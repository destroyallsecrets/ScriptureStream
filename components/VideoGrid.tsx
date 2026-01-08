import React from 'react';
import { Play } from 'lucide-react';
import { VideoMetadata } from '../types';

interface VideoGridProps {
  videos: VideoMetadata[];
  onVideoSelect: (id: string) => void;
}

const VideoGrid: React.FC<VideoGridProps> = ({ videos, onVideoSelect }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {videos.map((video) => (
        <div 
          key={video.id} 
          onClick={() => onVideoSelect(video.id)}
          className="group cursor-pointer flex flex-col"
        >
          <div className="relative aspect-video rounded-xl overflow-hidden mb-3 bg-gray-800">
            <img 
              src={video.thumbnail} 
              alt={video.title} 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" />
            <span className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-1.5 py-0.5 rounded font-medium">
              {video.duration}
            </span>
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
               <div className="bg-black/50 rounded-full p-3 backdrop-blur-sm">
                  <Play className="w-6 h-6 text-white fill-white" />
               </div>
            </div>
          </div>
          
          <div className="flex gap-3">
             <div className="w-9 h-9 rounded-full bg-gray-700 flex-shrink-0 flex items-center justify-center text-amber-500 font-bold text-sm">
                {video.speaker.charAt(0)}
             </div>
             <div>
                <h3 className="text-white font-semibold line-clamp-2 leading-tight mb-1 group-hover:text-amber-500 transition-colors">
                  {video.title}
                </h3>
                <p className="text-gray-400 text-sm hover:text-white transition-colors">{video.speaker}</p>
                <div className="flex gap-1 text-gray-500 text-xs mt-0.5">
                   <span>{video.views.toLocaleString()} views</span>
                   <span>•</span>
                   <span>{new Date(video.uploadDate).toLocaleDateString()}</span>
                </div>
             </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default VideoGrid;