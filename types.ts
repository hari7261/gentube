export interface Video {
  id: string;
  title: string;
  thumbnailUrl: string;
  channelName: string;
  channelAvatarUrl: string;
  views: string;
  uploadedAt: string;
  description: string;
  duration: string;
  videoUrl?: string; // Optional actual URL for playing
}

export interface Comment {
  id: string;
  author: string;
  avatarUrl: string;
  text: string;
  likes: number;
  timeAgo: string;
}

export interface VideoGenerationState {
  isGenerating: boolean;
  progress: string;
  videoUrl: string | null;
  error: string | null;
}

// Global interface for the AI Studio key selection
declare global {
  interface AIStudio {
    hasSelectedApiKey: () => Promise<boolean>;
    openSelectKey: () => Promise<void>;
  }

  interface Window {
    aistudio?: AIStudio;
  }
}