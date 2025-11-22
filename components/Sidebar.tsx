import React from 'react';
import { Home, Compass, MonitorPlay, Clock, ThumbsUp, Flame, Music2, Gamepad2, Trophy, Newspaper, Clapperboard } from 'lucide-react';
import { Link } from 'react-router-dom';

interface SidebarProps {
  isOpen: boolean;
  onCategoryClick: (cat: string) => void;
  onCloseMobile: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onCategoryClick, onCloseMobile }) => {
  const mainLinks = [
    { icon: Home, label: "Home", cat: "general" },
    { icon: Compass, label: "Shorts", cat: "shorts" },
    { icon: MonitorPlay, label: "Subscriptions", cat: "creators" },
  ];

  const libraryLinks = [
    { icon: Clock, label: "History" },
    { icon: ThumbsUp, label: "Liked videos" },
    { icon: Clapperboard, label: "Your videos" },
  ];

  const exploreLinks = [
    { icon: Flame, label: "Trending", cat: "trending" },
    { icon: Music2, label: "Music", cat: "music" },
    { icon: Gamepad2, label: "Gaming", cat: "gaming" },
    { icon: Trophy, label: "Sports", cat: "sports" },
    { icon: Newspaper, label: "News", cat: "news" },
  ];

  const handleLinkClick = (cat?: string) => {
    if (cat) onCategoryClick(cat);
    onCloseMobile(); // Close sidebar on mobile when clicked
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={onCloseMobile}
        />
      )}

      {/* Sidebar */}
      <aside 
        className={`
          fixed top-14 left-0 bottom-0 w-60 bg-[#0f0f0f] overflow-y-auto custom-scrollbar z-40 
          transition-transform duration-200 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full'} 
          lg:translate-x-0 lg:static lg:block
          ${!isOpen ? 'lg:hidden' : ''}
        `}
      >
        <div className="px-3 py-2">
          <div className="mb-4 border-b border-[#303030] pb-4">
            {mainLinks.map((link) => (
              <Link 
                key={link.label}
                to="/" 
                onClick={() => handleLinkClick(link.cat)}
                className="flex items-center gap-5 px-3 py-2.5 rounded-lg hover:bg-[#272727] text-white transition-colors"
              >
                <link.icon className="w-6 h-6" />
                <span className="text-sm font-medium">{link.label}</span>
              </Link>
            ))}
          </div>

          <div className="mb-4 border-b border-[#303030] pb-4">
            <h3 className="px-3 py-2 text-base font-semibold text-white">You</h3>
            {libraryLinks.map((link) => (
              <div 
                key={link.label} 
                className="flex items-center gap-5 px-3 py-2.5 rounded-lg hover:bg-[#272727] text-white transition-colors cursor-pointer"
              >
                <link.icon className="w-6 h-6" />
                <span className="text-sm font-medium">{link.label}</span>
              </div>
            ))}
          </div>

          <div className="mb-4 pb-4">
            <h3 className="px-3 py-2 text-base font-semibold text-white">Explore</h3>
            {exploreLinks.map((link) => (
              <Link 
                key={link.label}
                to="/" 
                onClick={() => handleLinkClick(link.cat)}
                className="flex items-center gap-5 px-3 py-2.5 rounded-lg hover:bg-[#272727] text-white transition-colors"
              >
                <link.icon className="w-6 h-6" />
                <span className="text-sm font-medium">{link.label}</span>
              </Link>
            ))}
          </div>
          
          <div className="px-3 py-4 text-xs text-[#aaa]">
            <p>Built with Gemini API</p>
            <p>&copy; 2025 GenTube</p>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;