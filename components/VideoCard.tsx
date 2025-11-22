import React from 'react';
import { Video } from '../types';
import { useNavigate } from 'react-router-dom';

interface VideoCardProps {
  video: Video;
}

const VideoCard: React.FC<VideoCardProps> = ({ video }) => {
  const navigate = useNavigate();

  return (
    <div 
      className="flex flex-col gap-2 cursor-pointer group" 
      onClick={() => navigate(`/watch/${video.id}`, { state: { video } })}
    >
      <div className="relative aspect-video rounded-xl overflow-hidden bg-gray-800">
        <img 
          src={video.thumbnailUrl} 
          alt={video.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
        />
        <div className="absolute bottom-1.5 right-1.5 bg-black/80 text-white text-xs font-medium px-1.5 py-0.5 rounded">
          {video.duration}
        </div>
      </div>
      <div className="flex gap-3 mt-1">
        <div className="flex-shrink-0">
          <img 
            src={video.channelAvatarUrl} 
            alt={video.channelName} 
            className="w-9 h-9 rounded-full object-cover bg-gray-700"
          />
        </div>
        <div className="flex flex-col">
          <h3 className="text-white text-base font-semibold leading-5 line-clamp-2" title={video.title}>
            {video.title}
          </h3>
          <div className="text-[#aaa] text-sm mt-1">
            <div className="hover:text-white transition-colors">{video.channelName}</div>
            <div className="flex items-center">
              <span>{video.views}</span>
              <span className="mx-1">•</span>
              <span>{video.uploadedAt}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoCard;
