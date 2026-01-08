import React, { useState } from 'react';
import { 
  Menu, Search, Upload, Settings, Video, Home, 
  LogOut, Bell, User, X, Film, Heart, Database, ChevronDown 
} from 'lucide-react';
import { ViewState } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  setView: (view: ViewState) => void;
  currentView: ViewState;
}

const Layout: React.FC<LayoutProps> = ({ children, setView, currentView }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  return (
    <div className="flex h-screen bg-gray-950 text-white overflow-hidden font-sans">
      {/* Sidebar */}
      <aside 
        className={`${isSidebarOpen ? 'w-64' : 'w-20'} 
        flex-shrink-0 bg-gray-900 border-r border-gray-800 transition-all duration-300 ease-in-out flex flex-col z-20`}
      >
        <div className="h-16 flex items-center justify-center border-b border-gray-800">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setView('home')}>
             <Film className="w-8 h-8 text-amber-500" />
             {isSidebarOpen && <span className="font-bold text-xl tracking-tight text-amber-50">ScriptureStream</span>}
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto py-4">
          <ul className="space-y-2 px-2">
            <NavItem icon={<Home />} label="Home" active={currentView === 'home'} onClick={() => setView('home')} isOpen={isSidebarOpen} />
            <NavItem icon={<Video />} label="Library" active={currentView === 'library'} onClick={() => setView('library')} isOpen={isSidebarOpen} />
            <NavItem icon={<Heart />} label="Favorites" active={currentView === 'favorites'} onClick={() => setView('favorites')} isOpen={isSidebarOpen} />
            <div className="my-4 border-t border-gray-800"></div>
            <NavItem icon={<Upload />} label="Upload" active={currentView === 'upload'} onClick={() => setView('upload')} isOpen={isSidebarOpen} />
            <NavItem icon={<Settings />} label="Admin Settings" active={currentView === 'settings'} onClick={() => setView('settings')} isOpen={isSidebarOpen} />
          </ul>
        </nav>

        <div className="p-4 border-t border-gray-800">
           <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="text-gray-400 hover:text-white mx-auto block">
              {isSidebarOpen ? '<< Collapse' : '>>'}
           </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 relative">
        {/* Header */}
        <header className="h-16 bg-gray-900 border-b border-gray-800 flex items-center justify-between px-6 shrink-0 z-10">
          <div className="flex items-center flex-1 max-w-2xl">
            <div className="relative w-full">
              <input 
                type="text" 
                placeholder="Search sermons, speakers, scriptures..." 
                className="w-full bg-gray-800 border border-gray-700 text-white pl-10 pr-4 py-2 rounded-full focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <Search className="w-5 h-5 text-gray-400 absolute left-3 top-2.5" />
            </div>
          </div>

          <div className="flex items-center gap-4 ml-4 relative">
            <button className="p-2 hover:bg-gray-800 rounded-full transition" onClick={() => setView('upload')}>
               <Upload className="w-6 h-6 text-gray-300" />
            </button>
            
            <div className="relative">
              <button 
                className={`p-2 rounded-full transition ${showNotifications ? 'bg-gray-800 text-white' : 'hover:bg-gray-800 text-gray-300'}`}
                onClick={() => { setShowNotifications(!showNotifications); setShowUserMenu(false); }}
              >
                 <Bell className="w-6 h-6" />
                 <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              
              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 bg-gray-900 border border-gray-700 rounded-xl shadow-2xl p-4 animate-in fade-in slide-in-from-top-2">
                   <h3 className="font-bold text-lg mb-3">Notifications</h3>
                   <div className="space-y-3">
                      <div className="flex gap-3 items-start p-2 hover:bg-gray-800 rounded cursor-pointer">
                         <div className="w-2 h-2 mt-2 bg-blue-500 rounded-full shrink-0"></div>
                         <div>
                            <p className="text-sm font-semibold">New Sermon Uploaded</p>
                            <p className="text-xs text-gray-400">Pastor Ellie just uploaded "Faith in Action".</p>
                            <p className="text-[10px] text-gray-500 mt-1">2 hours ago</p>
                         </div>
                      </div>
                      <div className="flex gap-3 items-start p-2 hover:bg-gray-800 rounded cursor-pointer">
                         <div className="w-2 h-2 mt-2 bg-amber-500 rounded-full shrink-0"></div>
                         <div>
                            <p className="text-sm font-semibold">System Update</p>
                            <p className="text-xs text-gray-400">ScriptureStream v1.0.4 is now live.</p>
                            <p className="text-[10px] text-gray-500 mt-1">1 day ago</p>
                         </div>
                      </div>
                   </div>
                </div>
              )}
            </div>

            <div className="relative">
               <button 
                 className="flex items-center gap-2 hover:bg-gray-800 p-1 pr-3 rounded-full transition"
                 onClick={() => { setShowUserMenu(!showUserMenu); setShowNotifications(false); }}
               >
                 <div className="w-8 h-8 bg-amber-600 rounded-full flex items-center justify-center text-sm font-bold">
                   GS
                 </div>
                 <ChevronDown className="w-4 h-4 text-gray-400" />
               </button>

               {showUserMenu && (
                 <div className="absolute right-0 mt-2 w-56 bg-gray-900 border border-gray-700 rounded-xl shadow-2xl py-2 animate-in fade-in slide-in-from-top-2">
                    <div className="px-4 py-3 border-b border-gray-800 mb-2">
                       <p className="font-bold">Guest User</p>
                       <p className="text-xs text-gray-400">viewer@scripturestream.org</p>
                    </div>
                    <button className="w-full text-left px-4 py-2 hover:bg-gray-800 flex items-center gap-2 text-sm text-gray-300">
                       <User className="w-4 h-4" /> Profile
                    </button>
                    <button className="w-full text-left px-4 py-2 hover:bg-gray-800 flex items-center gap-2 text-sm text-gray-300">
                       <Settings className="w-4 h-4" /> Settings
                    </button>
                    <div className="border-t border-gray-800 my-2"></div>
                    <button className="w-full text-left px-4 py-2 hover:bg-gray-800 flex items-center gap-2 text-sm text-red-400">
                       <LogOut className="w-4 h-4" /> Sign Out
                    </button>
                 </div>
               )}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-6 scroll-smooth" onClick={() => { setShowNotifications(false); setShowUserMenu(false); }}>
          {children}
        </main>
      </div>
    </div>
  );
};

const NavItem = ({ icon, label, active = false, onClick, isOpen }: any) => (
  <li>
    <button 
      onClick={onClick}
      className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-colors ${active ? 'bg-gray-800 text-amber-500 font-medium' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`}
    >
      <span className={active ? 'text-amber-500' : 'text-gray-400'}>{icon}</span>
      {isOpen && <span>{label}</span>}
    </button>
  </li>
);

export default Layout;