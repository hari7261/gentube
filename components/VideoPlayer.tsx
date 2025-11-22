import React, { useEffect, useState } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import { Video, Comment } from '../types';
import { fetchComments, fetchRelatedVideos } from '../services/geminiService';
import { SAMPLE_VIDEO_URL } from '../constants';
import { ThumbsUp, ThumbsDown, Share2, Scissors, MoreHorizontal, Check } from 'lucide-react';
import CommentSection from './CommentSection';
import CompactVideoCard from './CompactVideoCard';
import { LineChart, Line, Tooltip, ResponsiveContainer } from 'recharts';

const VideoPlayer: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  const navigate = useNavigate();
  
  const [video, setVideo] = useState<Video | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [relatedVideos, setRelatedVideos] = useState<Video[]>([]);
  
  const [loadingComments, setLoadingComments] = useState(false);
  const [loadingRelated, setLoadingRelated] = useState(false);
  
  const [subscribed, setSubscribed] = useState(false);
  const [liked, setLiked] = useState(false);
  const [showDescription, setShowDescription] = useState(false);

  // Mock analytics data
  const data = [
    { name: '0:00', uv: 4000 },
    { name: '2:00', uv: 3000 },
    { name: '4:00', uv: 2000 },
    { name: '6:00', uv: 2780 },
    { name: '8:00', uv: 1890 },
    { name: '10:00', uv: 2390 },
    { name: '12:00', uv: 3490 },
  ];

  useEffect(() => {
    if (location.state?.video) {
      setVideo(location.state.video);
      // Reset states
      setSubscribed(false);
      setLiked(false);
      setShowDescription(false);
      window.scrollTo(0, 0);
    } else {
      // Fallback if accessed directly (mock)
      navigate('/');
    }
  }, [location.state, id, navigate]);

  useEffect(() => {
    if (video) {
      setLoadingComments(true);
      fetchComments(video.title)
        .then(setComments)
        .finally(() => setLoadingComments(false));

      setLoadingRelated(true);
      fetchRelatedVideos(video.title)
        .then(setRelatedVideos)
        .finally(() => setLoadingRelated(false));
    }
  }, [video]);

  if (!video) return <div className="p-10 text-center text-white">Loading video...</div>;

  return (
    <div className="flex flex-col lg:flex-row p-4 lg:p-6 gap-6 max-w-[1800px] mx-auto">
      {/* Main Content */}
      <div className="flex-1 min-w-0">
        {/* Player */}
        <div className="aspect-video w-full bg-black rounded-xl overflow-hidden shadow-2xl relative border border-[#333]">
          <video 
            src={video.videoUrl || SAMPLE_VIDEO_URL} 
            controls 
            autoPlay 
            className="w-full h-full object-contain"
          />
        </div>

        {/* Title */}
        <h1 className="text-xl font-bold mt-4 text-white leading-tight">{video.title}</h1>
        
        {/* Channel & Actions Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mt-2 pb-4 border-b border-[#303030] gap-4">
          
          {/* Channel Info */}
          <div className="flex items-center gap-3">
            <img src={video.channelAvatarUrl} alt={video.channelName} className="w-10 h-10 rounded-full bg-gray-700 object-cover" />
            <div className="flex flex-col">
              <h3 className="font-semibold text-white text-base hover:text-gray-200 cursor-pointer">{video.channelName}</h3>
              <p className="text-xs text-[#aaa]">1.2M subscribers</p>
            </div>
            <button 
              onClick={() => setSubscribed(!subscribed)}
              className={`ml-4 px-4 py-2 rounded-full text-sm font-semibold transition-colors flex items-center gap-2 ${
                subscribed ? 'bg-[#272727] text-white hover:bg-[#3f3f3f]' : 'bg-white text-black hover:bg-gray-200'
              }`}
            >
              {subscribed && <Check className="w-4 h-4" />}
              {subscribed ? 'Subscribed' : 'Subscribe'}
            </button>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 overflow-x-auto custom-scrollbar pb-1 sm:pb-0">
            <div className="flex items-center bg-[#272727] rounded-full h-9">
              <button 
                onClick={() => setLiked(!liked)}
                className={`flex items-center gap-2 px-4 hover:bg-[#3f3f3f] rounded-l-full h-full border-r border-[#3f3f3f] transition-colors ${liked ? 'text-blue-400' : 'text-white'}`}
              >
                <ThumbsUp className={`w-4 h-4 ${liked ? 'fill-current' : ''}`} />
                <span className="text-sm font-medium">{liked ? '12K+1' : '12K'}</span>
              </button>
              <button className="px-4 hover:bg-[#3f3f3f] rounded-r-full h-full transition-colors text-white">
                <ThumbsDown className="w-4 h-4" />
              </button>
            </div>
            <button className="flex items-center gap-2 bg-[#272727] hover:bg-[#3f3f3f] px-4 py-2 rounded-full text-sm font-medium text-white transition-colors whitespace-nowrap">
              <Share2 className="w-4 h-4" />
              Share
            </button>
            <button className="flex items-center gap-2 bg-[#272727] hover:bg-[#3f3f3f] px-4 py-2 rounded-full text-sm font-medium text-white transition-colors whitespace-nowrap hidden sm:flex">
              <Scissors className="w-4 h-4" />
              Clip
            </button>
            <button className="bg-[#272727] hover:bg-[#3f3f3f] p-2 rounded-full transition-colors text-white">
              <MoreHorizontal className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Description Box */}
        <div 
          className={`mt-4 bg-[#272727] p-3 rounded-xl hover:bg-[#333] transition-colors cursor-pointer ${showDescription ? '' : 'h-28 overflow-hidden'}`}
          onClick={() => setShowDescription(!showDescription)}
        >
          <div className="flex gap-2 text-sm font-medium text-white mb-2">
             <span>{video.views}</span>
             <span>{video.uploadedAt}</span>
             <span className="text-[#aaa]">#gentube #ai #gemini</span>
          </div>
          <p className="text-sm text-white whitespace-pre-line">
            {video.description}
          </p>
          <div className="text-sm font-semibold mt-2 text-white">
            {showDescription ? 'Show less' : '...more'}
          </div>
          
          {/* Analytics (Only visible when expanded) */}
          {showDescription && (
            <div className="mt-6 pt-4 border-t border-[#4f4f4f]">
              <p className="text-xs text-[#aaa] mb-2 font-bold uppercase">Key Moments (AI Analysis)</p>
              <div className="h-32 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={data}>
                    <Line type="monotone" dataKey="uv" stroke="#3ea6ff" strokeWidth={2} dot={false} />
                    <Tooltip 
                      contentStyle={{backgroundColor: '#0f0f0f', border: '1px solid #333', borderRadius: '4px'}} 
                      itemStyle={{color: '#fff'}} 
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}
        </div>

        {/* Comments */}
        <div className="mt-6">
          {loadingComments ? (
             <div className="h-20 flex items-center justify-center">
               <div className="animate-spin rounded-full h-6 w-6 border-t-2 border-white"></div>
             </div>
          ) : (
            <CommentSection comments={comments} />
          )}
        </div>
      </div>

      {/* Related Videos (Sidebar on Desktop, Bottom on Mobile) */}
      <div className="lg:w-[380px] flex flex-col gap-4">
        <div className="flex gap-2 mb-2 overflow-x-auto pb-2 custom-scrollbar">
           <button className="bg-white text-black px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap">All</button>
           <button className="bg-[#272727] text-white px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-[#3f3f3f] whitespace-nowrap">From {video.channelName}</button>
           <button className="bg-[#272727] text-white px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-[#3f3f3f] whitespace-nowrap">Related</button>
        </div>

        {loadingRelated ? (
          [...Array(8)].map((_, i) => (
            <div key={i} className="flex gap-2 animate-pulse">
              <div className="w-40 h-24 bg-[#272727] rounded-lg"></div>
              <div className="flex-1 flex flex-col gap-2">
                <div className="h-3 bg-[#272727] rounded w-3/4"></div>
                <div className="h-2 bg-[#272727] rounded w-1/2"></div>
              </div>
            </div>
          ))
        ) : (
          relatedVideos.map((vid) => (
            <CompactVideoCard key={vid.id} video={vid} />
          ))
        )}
      </div>
    </div>
  );
};

export default VideoPlayer;