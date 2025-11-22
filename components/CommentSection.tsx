import React from 'react';
import { Comment } from '../types';
import { ThumbsUp, ThumbsDown } from 'lucide-react';

interface CommentSectionProps {
  comments: Comment[];
}

const CommentSection: React.FC<CommentSectionProps> = ({ comments }) => {
  return (
    <div className="mt-6 max-w-4xl">
      <h3 className="text-xl font-bold mb-6">{comments.length} Comments</h3>
      <div className="flex flex-col gap-6">
        {comments.map((comment) => (
          <div key={comment.id} className="flex gap-4">
            <img 
              src={comment.avatarUrl} 
              alt={comment.author} 
              className="w-10 h-10 rounded-full object-cover bg-gray-700 flex-shrink-0"
            />
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-white">@{comment.author}</span>
                <span className="text-xs text-[#aaa]">{comment.timeAgo}</span>
              </div>
              <p className="text-sm text-white whitespace-pre-wrap">{comment.text}</p>
              <div className="flex items-center gap-4 mt-1">
                <button className="flex items-center gap-1.5 p-1 rounded-full hover:bg-[#272727]">
                  <ThumbsUp className="w-4 h-4 text-white" />
                  <span className="text-xs text-[#aaa]">{comment.likes}</span>
                </button>
                <button className="p-1 rounded-full hover:bg-[#272727]">
                  <ThumbsDown className="w-4 h-4 text-white" />
                </button>
                <button className="text-xs font-medium text-white hover:bg-[#272727] px-3 py-1 rounded-full">
                  Reply
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CommentSection;
