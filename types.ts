export interface VideoMetadata {
  id: string;
  title: string;
  description: string;
  url: string; // Blob URL or remote URL
  thumbnail: string;
  uploadDate: string;
  duration: string;
  views: number;
  
  // Bible Study Specifics
  scriptureReference: string;
  speaker: string;
  series: string;
  tags: string[];
  category: VideoCategory;
}

export enum VideoCategory {
  Sermon = 'Sermon',
  BibleStudy = 'Bible Study',
  Worship = 'Worship',
  Devotional = 'Devotional',
  Conference = 'Conference',
  Other = 'Other'
}

export interface Contact {
  id: string;
  name: string;
  email: string;
  role: 'Viewer' | 'Donor' | 'Volunteer';
  lastActive: string;
  notes: string;
}

export interface TerminalLog {
  type: 'input' | 'output' | 'system' | 'error';
  content: string;
  timestamp: string;
}

export type ViewState = 'home' | 'watch' | 'upload' | 'settings' | 'library' | 'favorites';

export interface ViewStateProps {
  currentView: ViewState;
  setView: (view: ViewState) => void;
  activeVideoId?: string;
  setActiveVideoId: (id: string | undefined) => void;
}