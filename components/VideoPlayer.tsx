import React, { useState, useEffect } from 'react';
import { Share2, Code, Heart, Link, Copy } from 'lucide-react';
import { VideoMetadata } from '../types';
import { getVideoById, getVideos, toggleFavorite, isFavorite } from '../services/storageService';

interface VideoPlayerProps {
  videoId: string;
  onVideoSelect: (id: string) => void;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({ videoId, onVideoSelect }) => {
  const video = getVideoById(videoId);
  const relatedVideos = getVideos().filter(v => v.id !== videoId);
  const [showShare, setShowShare] = useState(false);
  const [isFav, setIsFav] = useState(false);

  useEffect(() => {
    setIsFav(isFavorite(videoId));
  }, [videoId]);

  if (!video) return <div className="text-center p-10">Video not found</div>;

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    alert("Link copied to clipboard!");
    setShowShare(false);
  };

  const handleToggleFavorite = () => {
    const newState = toggleFavorite(videoId);
    setIsFav(newState);
  };

  return (
    <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-6 animate-in fade-in duration-500">
      {/* Main Player Column */}
      <div className="flex-1">
        <div className="aspect-video bg-black rounded-xl overflow-hidden shadow-2xl relative group">
          <video 
            src={video.url} 
            controls 
            autoPlay 
            className="w-full h-full object-contain"
            poster={video.thumbnail}
          >
            Your browser does not support the video tag.
          </video>
        </div>

        <div className="mt-4">
          <h1 className="text-2xl font-bold text-white mb-1">{video.title}</h1>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-gray-800">
            <div className="flex items-center gap-3">
               <div className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center text-amber-500 font-bold">
                 {video.speaker.charAt(0)}
               </div>
               <div>
                 <p className="font-semibold text-white">{video.speaker}</p>
                 <p className="text-xs text-gray-400">Speaker</p>
               </div>
            </div>

            <div className="flex items-center gap-2">
               <button 
                 onClick={handleToggleFavorite}
                 className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition ${isFav ? 'bg-pink-900/50 text-pink-500 hover:bg-pink-900' : 'bg-gray-800 text-gray-300 hover:bg-gray-700'}`}
               >
                  <Heart className={`w-4 h-4 ${isFav ? 'fill-pink-500' : ''}`} /> 
                  <span>{isFav ? 'Saved' : 'Save'}</span>
               </button>

               <div className="relative">
                 <button 
                    onClick={() => setShowShare(!showShare)}
                    className="flex items-center gap-2 px-4 py-2 bg-gray-800 rounded-full hover:bg-gray-700 text-sm font-medium text-gray-300"
                  >
                    <Share2 className="w-4 h-4" /> 
                    <span>Share</span>
                 </button>
                 {showShare && (
                   <div className="absolute top-full right-0 mt-2 w-56 bg-gray-800 border border-gray-700 rounded-lg shadow-xl z-20 p-2">
                      <button onClick={handleShare} className="w-full text-left px-3 py-2 hover:bg-gray-700 rounded flex items-center gap-2 text-sm text-gray-200">
                        <Code className="w-4 h-4" /> Embed Video
                      </button>
                      <button onClick={handleShare} className="w-full text-left px-3 py-2 hover:bg-gray-700 rounded flex items-center gap-2 text-sm text-gray-200">
                        <Copy className="w-4 h-4" /> Copy Link
                      </button>
                      <button onClick={handleShare} className="w-full text-left px-3 py-2 hover:bg-gray-700 rounded flex items-center gap-2 text-sm text-gray-200">
                        <Share2 className="w-4 h-4" /> Share to Social
                      </button>
                   </div>
                 )}
               </div>
            </div>
          </div>

          <div className="mt-4 p-4 bg-gray-800/50 rounded-xl hover:bg-gray-800 transition cursor-pointer">
             <div className="flex gap-2 text-sm font-semibold text-white mb-2">
                <span>{video.views.toLocaleString()} views</span>
                <span>•</span>
                <span>{new Date(video.uploadDate).toLocaleDateString()}</span>
             </div>
             <p className="text-sm text-gray-300 whitespace-pre-line leading-relaxed">
               {video.description}
             </p>
             <div className="mt-4 flex flex-wrap gap-2">
                <span className="px-2 py-1 bg-amber-900/30 text-amber-500 text-xs rounded border border-amber-900/50">
                  {video.scriptureReference}
                </span>
                <span className="px-2 py-1 bg-blue-900/30 text-blue-400 text-xs rounded border border-blue-900/50">
                  {video.series}
                </span>
                {video.tags.map(tag => (
                   <span key={tag} className="text-gray-500 text-xs">#{tag}</span>
                ))}
             </div>
          </div>
        </div>
      </div>

      {/* Related Videos Column */}
      <div className="lg:w-[350px] shrink-0 space-y-3">
         <h3 className="text-lg font-bold mb-2">Up Next</h3>
         {relatedVideos.map(rv => (
           <div 
             key={rv.id} 
             onClick={() => onVideoSelect(rv.id)}
             className="flex gap-2 cursor-pointer group hover:bg-gray-800/50 p-2 rounded-lg transition"
           >
              <div className="relative w-40 h-24 rounded-lg overflow-hidden shrink-0">
                 <img src={rv.thumbnail} alt={rv.title} className="w-full h-full object-cover group-hover:scale-105 transition" />
                 <span className="absolute bottom-1 right-1 bg-black/80 text-white text-xs px-1 rounded">
                   {rv.duration}
                 </span>
              </div>
              <div>
                <h4 className="font-semibold text-sm line-clamp-2 group-hover:text-amber-500 transition">{rv.title}</h4>
                <p className="text-gray-400 text-xs mt-1">{rv.speaker}</p>
                <div className="flex gap-1 text-gray-500 text-xs mt-0.5">
                   <span>{rv.views} views</span>
                   <span>•</span>
                   <span>{new Date(rv.uploadDate).toLocaleDateString()}</span>
                </div>
              </div>
           </div>
         ))}
      </div>
    </div>
  );
};

export default VideoPlayer;