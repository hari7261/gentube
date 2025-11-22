import React, { useState } from 'react';
import { Menu, Search, Video as VideoIcon, Bell, Mic } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

interface HeaderProps {
  toggleSidebar: () => void;
  onSearch: (query: string) => void;
  onCreateClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ toggleSidebar, onSearch, onCreateClick }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isListening, setIsListening] = useState(false);
  const navigate = useNavigate();

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onSearch(searchQuery);
      navigate('/');
    }
  };

  const startVoiceSearch = () => {
    if ('webkitSpeechRecognition' in window) {
      const recognition = new (window as any).webkitSpeechRecognition();
      recognition.continuous = false;
      recognition.lang = 'en-US';
      
      recognition.onstart = () => setIsListening(true);
      recognition.onend = () => setIsListening(false);
      
      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setSearchQuery(transcript);
        onSearch(transcript);
        navigate('/');
      };
      
      recognition.start();
    } else {
      alert("Voice search is not supported in this browser.");
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 h-14 bg-[#0f0f0f] flex items-center justify-between px-4 z-50 sticky-header border-b border-[#272727]">
      <div className="flex items-center gap-4">
        <button onClick={toggleSidebar} className="p-2 hover:bg-[#272727] rounded-full transition-colors">
          <Menu className="w-6 h-6 text-white" />
        </button>
        <Link to="/" className="flex items-center gap-1" onClick={() => onSearch('general')}>
          <div className="bg-red-600 rounded-lg px-2 py-1 flex items-center justify-center">
             <div className="w-0 h-0 border-t-[4px] border-t-transparent border-l-[8px] border-l-white border-b-[4px] border-b-transparent ml-0.5"></div>
          </div>
          <span className="text-xl font-bold tracking-tighter text-white font-sans">GenTube</span>
        </Link>
      </div>

      <div className="hidden md:flex items-center flex-1 max-w-[720px] ml-10">
        <form onSubmit={handleSearchSubmit} className="flex flex-1 items-center">
          <div className="flex flex-1 items-center relative">
            <input
              type="text"
              placeholder="Search"
              className="w-full bg-[#121212] border border-[#303030] rounded-l-full py-2 px-4 text-white focus:outline-none focus:border-blue-500 shadow-inner"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <button type="submit" className="bg-[#222] border border-l-0 border-[#303030] rounded-r-full py-2 px-5 hover:bg-[#303030] transition-colors">
            <Search className="w-5 h-5 text-gray-400" />
          </button>
        </form>
        <button 
          onClick={startVoiceSearch}
          className={`ml-4 p-2 rounded-full transition-colors ${isListening ? 'bg-red-600 animate-pulse' : 'bg-[#181818] hover:bg-[#303030]'}`}
          title="Search with voice"
        >
          <Mic className="w-5 h-5 text-white" />
        </button>
      </div>

      <div className="flex items-center gap-3">
        <button 
          onClick={onCreateClick}
          className="flex items-center gap-2 p-2 hover:bg-[#272727] rounded-full transition-colors md:rounded-2xl md:px-3 md:bg-[#222]"
          title="Create with AI"
        >
          <VideoIcon className="w-6 h-6 text-white" />
          <span className="hidden md:inline text-sm font-medium">Create</span>
        </button>
        <button className="p-2 hover:bg-[#272727] rounded-full transition-colors hidden sm:block">
          <Bell className="w-6 h-6 text-white" />
        </button>
        <button className="p-1 hover:bg-[#272727] rounded-full transition-colors ml-1">
          <div className="w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center text-sm font-bold">
            G
          </div>
        </button>
      </div>
    </header>
  );
};

export default Header;