import { GoogleGenAI, Type } from "@google/genai";
import { Video, Comment } from "../types";

// Helper to get AI instance (handles key selection for Veo vs env for others)
const getAiClient = (apiKey?: string) => {
  const key = apiKey || process.env.API_KEY;
  if (!key) {
    console.error("No API key available");
    // Fallback or error handling
  }
  return new GoogleGenAI({ apiKey: key });
};

export const fetchHomeFeed = async (category: string = "general"): Promise<Video[]> => {
  const ai = getAiClient();
  try {
    const prompt = category === "general" 
      ? "Generate a list of 12 realistic YouTube video metadata items for a generic homepage feed. Mix of trending topics, tech, lifestyle, and entertainment."
      : `Generate a list of 12 realistic YouTube video metadata items for a feed category or search query: '${category}'. Make them highly relevant to '${category}'.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `${prompt} 
      Use random seeds for image URLs in the response to ensure variety (e.g., https://picsum.photos/seed/{random_string}/640/360).`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              title: { type: Type.STRING },
              thumbnailUrl: { type: Type.STRING },
              channelName: { type: Type.STRING },
              channelAvatarUrl: { type: Type.STRING },
              views: { type: Type.STRING },
              uploadedAt: { type: Type.STRING },
              duration: { type: Type.STRING },
              description: { type: Type.STRING },
            },
            required: ["id", "title", "thumbnailUrl", "channelName", "views", "uploadedAt", "duration", "description"],
          },
        },
      },
    });

    const text = response.text;
    if (!text) return [];
    return JSON.parse(text) as Video[];
  } catch (error) {
    console.error("Error fetching feed:", error);
    return [];
  }
};

export const fetchRelatedVideos = async (currentVideoTitle: string): Promise<Video[]> => {
  const ai = getAiClient();
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Generate 10 related video recommendations for a user currently watching: "${currentVideoTitle}".
      Make them relevant to the topic. Use random seeds for thumbnails.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              title: { type: Type.STRING },
              thumbnailUrl: { type: Type.STRING },
              channelName: { type: Type.STRING },
              channelAvatarUrl: { type: Type.STRING },
              views: { type: Type.STRING },
              uploadedAt: { type: Type.STRING },
              duration: { type: Type.STRING },
              description: { type: Type.STRING },
            },
            required: ["id", "title", "thumbnailUrl", "channelName", "views", "uploadedAt", "duration"],
          },
        },
      },
    });

    const text = response.text;
    if (!text) return [];
    return JSON.parse(text) as Video[];
  } catch (error) {
    console.error("Error fetching related videos:", error);
    return [];
  }
};

export const fetchComments = async (videoTitle: string): Promise<Comment[]> => {
  const ai = getAiClient();
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Generate 15 realistic YouTube comments for a video titled: "${videoTitle}". 
      Include a mix of funny, supportive, questions, and random comments. 
      Use https://picsum.photos/seed/{random}/100/100 for avatars.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              author: { type: Type.STRING },
              avatarUrl: { type: Type.STRING },
              text: { type: Type.STRING },
              likes: { type: Type.NUMBER },
              timeAgo: { type: Type.STRING },
            },
          },
        },
      },
    });
    
    const text = response.text;
    if (!text) return [];
    return JSON.parse(text) as Comment[];
  } catch (error) {
    console.error("Error fetching comments:", error);
    return [];
  }
};

export const generateVeoVideo = async (prompt: string): Promise<string | null> => {
  // Check for paid key selection
  if (window.aistudio?.hasSelectedApiKey) {
    const hasKey = await window.aistudio.hasSelectedApiKey();
    if (!hasKey) {
       if (window.aistudio.openSelectKey) {
         await window.aistudio.openSelectKey();
       } else {
         throw new Error("API Key selection not supported in this environment.");
       }
    }
  }

  // Create client specifically for this call to ensure we pick up the selected key
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY }); 

  try {
    console.log("Starting video generation...");
    let operation = await ai.models.generateVideos({
      model: 'veo-3.1-fast-generate-preview',
      prompt: prompt,
      config: {
        numberOfVideos: 1,
        resolution: '720p',
        aspectRatio: '16:9'
      }
    });

    while (!operation.done) {
      console.log("Waiting for video...");
      await new Promise(resolve => setTimeout(resolve, 5000));
      operation = await ai.operations.getVideosOperation({operation: operation});
    }

    const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
    if (!downloadLink) return null;

    // Fetch the actual blob to create a local URL for the video tag
    const res = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);
    const blob = await res.blob();
    return URL.createObjectURL(blob);

  } catch (error) {
    console.error("Video generation failed:", error);
    throw error;
  }
};