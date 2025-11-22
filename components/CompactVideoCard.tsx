import React from 'react';
import { Video } from '../types';
import { useNavigate } from 'react-router-dom';

interface CompactVideoCardProps {
  video: Video;
}

const CompactVideoCard: React.FC<CompactVideoCardProps> = ({ video }) => {
  const navigate = useNavigate();

  return (
    <div 
      className="flex gap-2 cursor-pointer group" 
      onClick={() => navigate(`/watch/${video.id}`, { state: { video } })}
    >
      <div className="relative w-40 h-24 flex-shrink-0 rounded-lg overflow-hidden bg-gray-800">
        <img 
          src={video.thumbnailUrl} 
          alt={video.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
        />
        <div className="absolute bottom-1 right-1 bg-black/80 text-white text-xs font-medium px-1 py-0.5 rounded">
          {video.duration}
        </div>
      </div>
      <div className="flex flex-col gap-1 py-1 min-w-0">
        <h3 className="text-white text-sm font-semibold leading-tight line-clamp-2 text-ellipsis group-hover:text-gray-200" title={video.title}>
          {video.title}
        </h3>
        <div className="text-[#aaa] text-xs">
          <div className="hover:text-white transition-colors truncate">{video.channelName}</div>
          <div className="flex items-center mt-0.5">
            <span>{video.views}</span>
            <span className="mx-1">•</span>
            <span>{video.uploadedAt}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompactVideoCard;