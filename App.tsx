import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import VideoGrid from './components/VideoGrid';
import VideoPlayer from './components/VideoPlayer';
import UploadManager from './components/UploadManager';
import SettingsDashboard from './components/SettingsDashboard';
import LibraryView from './components/LibraryView';
import { ViewState } from './types';
import { getVideos } from './services/storageService';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('home');
  const [activeVideoId, setActiveVideoId] = useState<string | undefined>(undefined);
  const [videos, setVideos] = useState(getVideos());

  // Refresh videos when view changes (mostly for after upload)
  useEffect(() => {
    setVideos(getVideos());
  }, [currentView]);

  const handleVideoSelect = (id: string) => {
    setActiveVideoId(id);
    setCurrentView('watch');
  };

  const handleUploadComplete = () => {
    setCurrentView('home');
  };

  return (
    <Layout currentView={currentView} setView={setCurrentView}>
      {currentView === 'home' && (
        <>
          <h2 className="text-2xl font-bold mb-6">Latest Messages</h2>
          <VideoGrid videos={videos} onVideoSelect={handleVideoSelect} />
        </>
      )}

      {currentView === 'library' && (
        <LibraryView onVideoSelect={handleVideoSelect} />
      )}

      {currentView === 'favorites' && (
        <LibraryView onVideoSelect={handleVideoSelect} showFavoritesOnly={true} />
      )}

      {currentView === 'watch' && activeVideoId && (
        <VideoPlayer 
          videoId={activeVideoId} 
          onVideoSelect={handleVideoSelect} 
        />
      )}

      {currentView === 'upload' && (
        <UploadManager onComplete={handleUploadComplete} />
      )}

      {currentView === 'settings' && (
        <SettingsDashboard />
      )}
    </Layout>
  );
};

export default App;