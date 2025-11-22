import React, { useState } from 'react';
import Header from './Header';
import Sidebar from './Sidebar';
import { Outlet } from 'react-router-dom';
import CreateVideoModal from './CreateVideoModal';

const Layout: React.FC<{ onSearch: (q: string) => void }> = ({ onSearch }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);
  // For mobile, clicking a category should close sidebar
  const closeMobileSidebar = () => {
    if (window.innerWidth < 1024) { // lg breakpoint
      setIsSidebarOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-white font-sans">
      <Header 
        toggleSidebar={toggleSidebar} 
        onSearch={onSearch} 
        onCreateClick={() => setIsCreateModalOpen(true)}
      />
      <div className="flex pt-14">
        <Sidebar 
          isOpen={isSidebarOpen} 
          onCategoryClick={(cat) => { onSearch(cat); closeMobileSidebar(); }} 
          onCloseMobile={() => setIsSidebarOpen(false)}
        />
        <main className={`flex-1 overflow-x-hidden ${isSidebarOpen ? 'lg:ml-60' : ''} transition-all duration-300`}>
          <Outlet />
        </main>
      </div>
      <CreateVideoModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} />
    </div>
  );
};

export default Layout;