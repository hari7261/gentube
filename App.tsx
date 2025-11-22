import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, useOutletContext } from 'react-router-dom';
import Layout from './components/Layout';
import VideoGrid from './components/VideoGrid';
import VideoPlayer from './components/VideoPlayer';
import CategoryPills from './components/CategoryPills';
import { fetchHomeFeed } from './services/geminiService';
import { Video } from './types';
import { MOCK_VIDEOS } from './constants';

// Page Component for Home/Search results
const FeedPage: React.FC<{ 
  videos: Video[], 
  loading: boolean, 
  currentCategory: string, 
  onCategorySelect: (cat: string) => void 
}> = ({ videos, loading, currentCategory, onCategorySelect }) => {
  return (
    <div className="flex flex-col h-full">
      <CategoryPills selectedCategory={currentCategory === 'general' ? 'All' : currentCategory} onSelect={onCategorySelect} />
      <VideoGrid videos={videos} isLoading={loading} />
    </div>
  );
};

const App: React.FC = () => {
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentCategory, setCurrentCategory] = useState("general");

  const loadFeed = async (query: string) => {
    setLoading(true);
    setCurrentCategory(query);
    try {
      // Use Gemini to fetch generic feed or specific search results
      const results = await fetchHomeFeed(query);
      setVideos(results.length > 0 ? results : MOCK_VIDEOS);
    } catch (e) {
      console.error(e);
      setVideos(MOCK_VIDEOS);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadFeed("general");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Layout onSearch={loadFeed} />}>
          <Route index element={
            <FeedPage 
              videos={videos} 
              loading={loading} 
              currentCategory={currentCategory} 
              onCategorySelect={loadFeed} 
            />
          } />
          <Route path="watch/:id" element={<VideoPlayer />} />
        </Route>
      </Routes>
    </HashRouter>
  );
};

export default App;