import React, { useState, useCallback } from 'react';
import { Upload, X, FileVideo, Wand2, Check } from 'lucide-react';
import { VideoMetadata, VideoCategory } from '../types';
import { addVideo } from '../services/storageService';
import { generateSEO } from '../services/geminiService';

interface UploadItem {
  file: File;
  id: string;
  metadata: Partial<VideoMetadata>;
  status: 'pending' | 'generating' | 'ready';
}

const UploadManager: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [uploads, setUploads] = useState<UploadItem[]>([]);
  const [isDragging, setIsDragging] = useState(false);

  // Drag and Drop Handlers
  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') setIsDragging(true);
    else if (e.type === 'dragleave') setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      processFiles(Array.from(e.dataTransfer.files));
    }
  }, []);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      processFiles(Array.from(e.target.files));
    }
  };

  const processFiles = (files: File[]) => {
    const newUploads = files.map(file => ({
      file,
      id: Math.random().toString(36).substr(2, 9),
      metadata: {
        title: file.name.replace(/\.[^/.]+$/, ""),
        description: "",
        speaker: "",
        series: "",
        scriptureReference: "",
        tags: [],
        category: VideoCategory.BibleStudy
      },
      status: 'pending' as const
    }));
    setUploads(prev => [...prev, ...newUploads]);
  };

  // AI Generation Handler
  const handleAIGenerate = async (id: string) => {
    const item = uploads.find(u => u.id === id);
    if (!item || !item.metadata.title) return;

    setUploads(prev => prev.map(u => u.id === id ? { ...u, status: 'generating' } : u));

    const seo = await generateSEO(item.metadata.title!, item.metadata.description || item.metadata.title!);
    
    setUploads(prev => prev.map(u => u.id === id ? { 
      ...u, 
      status: 'ready',
      metadata: {
        ...u.metadata,
        title: seo.title,
        description: seo.description,
        tags: seo.tags
      }
    } : u));
  };

  // Update specific field
  const updateMetadata = (id: string, field: keyof VideoMetadata, value: any) => {
    setUploads(prev => prev.map(u => u.id === id ? {
      ...u,
      metadata: { ...u.metadata, [field]: value }
    } : u));
  };

  // Final Publish
  const handlePublishAll = () => {
    uploads.forEach(u => {
      const blobUrl = URL.createObjectURL(u.file);
      const newVideo: VideoMetadata = {
        id: u.id,
        title: u.metadata.title || 'Untitled',
        description: u.metadata.description || '',
        url: blobUrl,
        thumbnail: 'https://picsum.photos/640/360', // Placeholder
        uploadDate: new Date().toISOString(),
        duration: '00:00', // Placeholder without real processing
        views: 0,
        speaker: u.metadata.speaker || 'Unknown Speaker',
        series: u.metadata.series || 'General',
        scriptureReference: u.metadata.scriptureReference || '',
        tags: u.metadata.tags || [],
        category: u.metadata.category || VideoCategory.Other
      };
      addVideo(newVideo);
    });
    alert(`Successfully published ${uploads.length} videos!`);
    onComplete();
  };

  return (
    <div className="max-w-5xl mx-auto">
      <h2 className="text-3xl font-bold mb-6">Bulk Upload Studio</h2>
      
      {/* Drop Zone */}
      <div 
        onDragEnter={handleDrag} 
        onDragLeave={handleDrag} 
        onDragOver={handleDrag} 
        onDrop={handleDrop}
        className={`border-2 border-dashed rounded-2xl p-10 text-center transition-all ${isDragging ? 'border-amber-500 bg-amber-900/10' : 'border-gray-700 hover:border-gray-500'}`}
      >
        <Upload className="w-12 h-12 mx-auto text-gray-400 mb-4" />
        <p className="text-xl font-medium mb-2">Drag & Drop videos here</p>
        <p className="text-gray-500 mb-6">or</p>
        <label className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-3 rounded-full cursor-pointer font-semibold transition">
          Select Files
          <input type="file" multiple accept="video/*" className="hidden" onChange={handleFileSelect} />
        </label>
      </div>

      {/* Upload List */}
      <div className="mt-8 space-y-6">
        {uploads.map((item, index) => (
          <div key={item.id} className="bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-700 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-start justify-between mb-4">
               <div className="flex items-center gap-3">
                 <div className="w-12 h-12 bg-gray-900 rounded-lg flex items-center justify-center">
                    <FileVideo className="text-amber-500" />
                 </div>
                 <div>
                   <h3 className="font-bold text-lg truncate max-w-md">{item.file.name}</h3>
                   <span className="text-xs text-gray-400">{(item.file.size / (1024*1024)).toFixed(2)} MB</span>
                 </div>
               </div>
               <button onClick={() => setUploads(prev => prev.filter(u => u.id !== item.id))} className="text-gray-400 hover:text-red-500">
                 <X className="w-5 h-5" />
               </button>
            </div>

            {/* Metadata Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               <div className="space-y-4">
                  <div className="flex gap-2">
                    <input 
                      className="flex-1 bg-gray-900 border border-gray-700 rounded p-2 text-sm focus:border-amber-500 outline-none" 
                      placeholder="Title"
                      value={item.metadata.title}
                      onChange={(e) => updateMetadata(item.id, 'title', e.target.value)}
                    />
                    <button 
                      onClick={() => handleAIGenerate(item.id)}
                      disabled={item.status === 'generating'}
                      className="bg-purple-600 hover:bg-purple-700 text-white p-2 rounded flex items-center gap-2 text-xs font-bold"
                      title="Auto-generate metadata with AI"
                    >
                       <Wand2 className={`w-4 h-4 ${item.status === 'generating' ? 'animate-spin' : ''}`} /> 
                       AI
                    </button>
                  </div>
                  <textarea 
                    className="w-full bg-gray-900 border border-gray-700 rounded p-2 text-sm h-24 focus:border-amber-500 outline-none resize-none" 
                    placeholder="Description"
                    value={item.metadata.description}
                    onChange={(e) => updateMetadata(item.id, 'description', e.target.value)}
                  />
               </div>
               <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <input 
                      className="bg-gray-900 border border-gray-700 rounded p-2 text-sm focus:border-amber-500 outline-none" 
                      placeholder="Speaker Name"
                      value={item.metadata.speaker}
                      onChange={(e) => updateMetadata(item.id, 'speaker', e.target.value)}
                    />
                     <select 
                       className="bg-gray-900 border border-gray-700 rounded p-2 text-sm focus:border-amber-500 outline-none"
                       value={item.metadata.category}
                       onChange={(e) => updateMetadata(item.id, 'category', e.target.value)}
                     >
                        {Object.values(VideoCategory).map(c => <option key={c} value={c}>{c}</option>)}
                     </select>
                  </div>
                  <input 
                    className="w-full bg-gray-900 border border-gray-700 rounded p-2 text-sm focus:border-amber-500 outline-none" 
                    placeholder="Scripture Reference (e.g. John 3:16)"
                    value={item.metadata.scriptureReference}
                    onChange={(e) => updateMetadata(item.id, 'scriptureReference', e.target.value)}
                  />
                  <div className="flex flex-wrap gap-2 min-h-[38px] items-center">
                    {item.metadata.tags?.map((tag, i) => (
                      <span key={i} className="bg-gray-700 px-2 py-1 rounded text-xs flex items-center gap-1">
                        #{tag} 
                        <X className="w-3 h-3 cursor-pointer" onClick={() => {
                          const newTags = item.metadata.tags?.filter((_, idx) => idx !== i);
                          updateMetadata(item.id, 'tags', newTags);
                        }}/>
                      </span>
                    ))}
                    <input 
                      className="bg-transparent border-none outline-none text-sm min-w-[100px]"
                      placeholder="Add tags (enter)..."
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          const val = e.currentTarget.value.trim();
                          if (val) {
                             const currentTags = item.metadata.tags || [];
                             updateMetadata(item.id, 'tags', [...currentTags, val]);
                             e.currentTarget.value = '';
                          }
                        }
                      }}
                    />
                  </div>
               </div>
            </div>
          </div>
        ))}

        {uploads.length > 0 && (
          <div className="sticky bottom-6 flex justify-end">
            <button 
              onClick={handlePublishAll}
              className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-full font-bold text-lg shadow-xl flex items-center gap-2 transform hover:-translate-y-1 transition"
            >
              <Check className="w-6 h-6" /> Publish {uploads.length} Videos
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default UploadManager;