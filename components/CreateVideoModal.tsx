import React, { useState } from 'react';
import { X, Loader2, Sparkles, AlertCircle } from 'lucide-react';
import { generateVeoVideo } from '../services/geminiService';

interface CreateVideoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CreateVideoModal: React.FC<CreateVideoModalProps> = ({ isOpen, onClose }) => {
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedVideoUrl, setGeneratedVideoUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setIsGenerating(true);
    setError(null);
    setGeneratedVideoUrl(null);

    try {
      const url = await generateVeoVideo(prompt);
      setGeneratedVideoUrl(url);
    } catch (err: any) {
      setError(err.message || "Failed to generate video");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="bg-[#1f1f1f] w-full max-w-2xl rounded-2xl shadow-2xl border border-[#333] flex flex-col max-h-[90vh]">
        <div className="flex items-center justify-between p-4 border-b border-[#333]">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-purple-400" />
            Create with Veo
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-[#333] rounded-full transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto custom-scrollbar">
          {!generatedVideoUrl && (
            <div className="flex flex-col gap-4">
              <label className="text-sm font-medium text-gray-300">Describe your video idea</label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="A cyberpunk city with flying cars in heavy rain, cinematic lighting..."
                className="w-full h-32 bg-[#121212] border border-[#333] rounded-xl p-4 text-white focus:outline-none focus:border-purple-500 resize-none"
              />
              <div className="text-xs text-gray-500">
                Note: This uses the premium Veo model. You will be asked to select a billed API key.
                <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" rel="noreferrer" className="text-blue-400 hover:underline ml-1">Learn more</a>
              </div>
            </div>
          )}

          {isGenerating && (
             <div className="flex flex-col items-center justify-center py-12 gap-4">
               <Loader2 className="w-10 h-10 text-purple-500 animate-spin" />
               <p className="text-gray-300 text-center animate-pulse">
                 Generating your masterpiece...<br/>
                 <span className="text-xs text-gray-500">This may take a minute or two.</span>
               </p>
             </div>
          )}

          {error && (
            <div className="mt-4 p-4 bg-red-900/20 border border-red-800 rounded-lg flex items-center gap-3 text-red-200">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              <p>{error}</p>
            </div>
          )}

          {generatedVideoUrl && (
            <div className="flex flex-col gap-4 animate-in fade-in zoom-in duration-300">
              <div className="aspect-video bg-black rounded-lg overflow-hidden border border-[#333]">
                <video src={generatedVideoUrl} controls autoPlay loop className="w-full h-full object-contain" />
              </div>
              <div className="p-4 bg-green-900/20 border border-green-800 rounded-lg text-green-200 text-center">
                Video generated successfully!
              </div>
            </div>
          )}
        </div>

        <div className="p-4 border-t border-[#333] flex justify-end gap-3">
          {generatedVideoUrl ? (
            <button 
              onClick={() => { setGeneratedVideoUrl(null); setPrompt(''); }}
              className="px-6 py-2 rounded-full font-medium bg-[#333] hover:bg-[#444] transition-colors"
            >
              Create Another
            </button>
          ) : (
             <button
              onClick={handleGenerate}
              disabled={isGenerating || !prompt.trim()}
              className="px-6 py-2 rounded-full font-medium bg-purple-600 hover:bg-purple-700 text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
            >
              {isGenerating ? 'Generating...' : 'Generate Video'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default CreateVideoModal;
