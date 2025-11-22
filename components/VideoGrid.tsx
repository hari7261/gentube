import React from 'react';
import { Video } from '../types';
import VideoCard from './VideoCard';

interface VideoGridProps {
  videos: Video[];
  isLoading: boolean;
}

const VideoGrid: React.FC<VideoGridProps> = ({ videos, isLoading }) => {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-8 p-6">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="flex flex-col gap-2 animate-pulse">
            <div className="aspect-video bg-[#272727] rounded-xl"></div>
            <div className="flex gap-3">
              <div className="w-9 h-9 rounded-full bg-[#272727] flex-shrink-0"></div>
              <div className="flex flex-col gap-2 w-full">
                <div className="h-4 bg-[#272727] rounded w-3/4"></div>
                <div className="h-3 bg-[#272727] rounded w-1/2"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-8 p-6">
      {videos.map((video) => (
        <VideoCard key={video.id} video={video} />
      ))}
    </div>
  );
};

export default VideoGrid;
