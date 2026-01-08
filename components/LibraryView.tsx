import React, { useState } from 'react';
import { Play, Search, Filter, Calendar, User, BookOpen } from 'lucide-react';
import { VideoMetadata, VideoCategory } from '../types';
import { getVideos, getFavorites } from '../services/storageService';

interface LibraryViewProps {
  onVideoSelect: (id: string) => void;
  showFavoritesOnly?: boolean;
}

const LibraryView: React.FC<LibraryViewProps> = ({ onVideoSelect, showFavoritesOnly = false }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState<string>('All');
  
  const allVideos = getVideos();
  const favorites = getFavorites();

  const filteredVideos = allVideos.filter(video => {
    const matchesSearch = 
      video.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
      video.speaker.toLowerCase().includes(searchTerm.toLowerCase()) ||
      video.scriptureReference.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = filterCategory === 'All' || video.category === filterCategory;
    
    const matchesFav = showFavoritesOnly ? favorites.includes(video.id) : true;

    return matchesSearch && matchesCategory && matchesFav;
  });

  return (
    <div className="max-w-7xl mx-auto">
       <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-3xl font-bold text-white mb-2">
              {showFavoritesOnly ? 'Your Favorites' : 'Video Library'}
            </h2>
            <p className="text-gray-400">
              {showFavoritesOnly 
                ? 'Manage your saved sermons and studies.' 
                : 'Browse the complete collection of biblical teaching.'}
            </p>
          </div>
          
          <div className="flex gap-4">
             <div className="relative">
                <Search className="w-5 h-5 absolute left-3 top-2.5 text-gray-500" />
                <input 
                  type="text" 
                  placeholder="Filter videos..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="bg-gray-800 border border-gray-700 text-white pl-10 pr-4 py-2 rounded-lg focus:outline-none focus:border-amber-500 w-64"
                />
             </div>
             {!showFavoritesOnly && (
               <select 
                 value={filterCategory}
                 onChange={(e) => setFilterCategory(e.target.value)}
                 className="bg-gray-800 border border-gray-700 text-white px-4 py-2 rounded-lg focus:outline-none focus:border-amber-500"
               >
                 <option value="All">All Categories</option>
                 {Object.values(VideoCategory).map(c => <option key={c} value={c}>{c}</option>)}
               </select>
             )}
          </div>
       </div>

       {filteredVideos.length === 0 ? (
         <div className="text-center py-20 bg-gray-900/50 rounded-2xl border border-gray-800 border-dashed">
            <p className="text-gray-500 text-xl">No videos found matching your criteria.</p>
            {showFavoritesOnly && <p className="text-gray-600 mt-2">Click the heart icon on any video to add it here.</p>}
         </div>
       ) : (
         <div className="space-y-4">
            {filteredVideos.map(video => (
               <div 
                 key={video.id} 
                 onClick={() => onVideoSelect(video.id)}
                 className="flex flex-col sm:flex-row gap-4 bg-gray-800/40 p-4 rounded-xl hover:bg-gray-800 transition cursor-pointer group border border-transparent hover:border-gray-700"
               >
                  <div className="relative w-full sm:w-64 aspect-video rounded-lg overflow-hidden shrink-0">
                     <img src={video.thumbnail} alt={video.title} className="w-full h-full object-cover group-hover:scale-105 transition" />
                     <span className="absolute bottom-1 right-1 bg-black/80 text-white text-xs px-1 rounded">
                       {video.duration}
                     </span>
                     <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/30">
                        <Play className="w-10 h-10 text-white fill-white" />
                     </div>
                  </div>
                  
                  <div className="flex-1 flex flex-col justify-center">
                     <div className="flex items-start justify-between">
                       <h3 className="text-lg font-bold text-white group-hover:text-amber-500 transition line-clamp-1">{video.title}</h3>
                       <span className={`px-2 py-0.5 rounded text-xs font-medium border ${
                          video.category === VideoCategory.Sermon ? 'bg-blue-900/30 text-blue-400 border-blue-900' : 
                          video.category === VideoCategory.BibleStudy ? 'bg-amber-900/30 text-amber-500 border-amber-900' :
                          'bg-gray-700 text-gray-300 border-gray-600'
                       }`}>
                         {video.category}
                       </span>
                     </div>
                     
                     <p className="text-gray-400 text-sm mt-1 line-clamp-2">{video.description}</p>
                     
                     <div className="flex flex-wrap items-center gap-4 mt-3 text-sm text-gray-500">
                        <div className="flex items-center gap-1.5">
                           <User className="w-4 h-4" />
                           <span>{video.speaker}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                           <BookOpen className="w-4 h-4" />
                           <span>{video.scriptureReference}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                           <Calendar className="w-4 h-4" />
                           <span>{new Date(video.uploadDate).toLocaleDateString()}</span>
                        </div>
                     </div>
                  </div>
               </div>
            ))}
         </div>
       )}
    </div>
  );
};

export default LibraryView;