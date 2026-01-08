import { VideoMetadata, VideoCategory, Contact } from '../types';

const VIDEO_STORAGE_KEY = 'scripturestream_videos';
const CRM_STORAGE_KEY = 'scripturestream_crm';
const FAVORITES_STORAGE_KEY = 'scripturestream_favorites';

// Mock Initial Data
const MOCK_VIDEOS: VideoMetadata[] = [
  {
    id: '1',
    title: 'The Gospel of John: Chapter 1',
    description: 'An in-depth look at the prologue of John dealing with the Word.',
    url: 'https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    thumbnail: 'https://picsum.photos/seed/john1/640/360',
    uploadDate: '2023-10-15T10:00:00Z',
    duration: '45:20',
    views: 1204,
    scriptureReference: 'John 1:1-18',
    speaker: 'Dr. Alan Grant',
    series: 'Gospel of John',
    tags: ['logos', 'incarnation', 'light'],
    category: VideoCategory.BibleStudy
  },
  {
    id: '2',
    title: 'Sunday Service: Faith in Action',
    description: 'Live recording of the Sunday morning service focusing on James 2.',
    url: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    thumbnail: 'https://picsum.photos/seed/james2/640/360',
    uploadDate: '2023-10-22T09:00:00Z',
    duration: '1:12:05',
    views: 342,
    scriptureReference: 'James 2',
    speaker: 'Pastor Ellie Sattler',
    series: 'Practical Faith',
    tags: ['works', 'faith', 'service'],
    category: VideoCategory.Sermon
  },
  {
    id: '3',
    title: 'Morning Devotional: Psalm 23',
    description: 'A quick 10 minute start to your day.',
    url: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    thumbnail: 'https://picsum.photos/seed/psalm23/640/360',
    uploadDate: '2023-10-23T06:00:00Z',
    duration: '10:00',
    views: 8900,
    scriptureReference: 'Psalm 23',
    speaker: 'Ian Malcolm',
    series: 'Daily Psalms',
    tags: ['peace', 'shepherd', 'comfort'],
    category: VideoCategory.Devotional
  }
];

const MOCK_CONTACTS: Contact[] = [
  { id: 'c1', name: 'Alice Johnson', email: 'alice@example.com', role: 'Donor', lastActive: '2023-10-20', notes: 'Monthly supporter' },
  { id: 'c2', name: 'Bob Smith', email: 'bob@example.com', role: 'Volunteer', lastActive: '2023-10-22', notes: 'Camera operator' },
  { id: 'c3', name: 'Charlie Brown', email: 'charlie@example.com', role: 'Viewer', lastActive: '2023-10-23', notes: 'Frequent commenter' },
];

export const getVideos = (): VideoMetadata[] => {
  const stored = localStorage.getItem(VIDEO_STORAGE_KEY);
  if (!stored) {
    localStorage.setItem(VIDEO_STORAGE_KEY, JSON.stringify(MOCK_VIDEOS));
    return MOCK_VIDEOS;
  }
  return JSON.parse(stored);
};

export const saveVideos = (videos: VideoMetadata[]) => {
  localStorage.setItem(VIDEO_STORAGE_KEY, JSON.stringify(videos));
};

export const addVideo = (video: VideoMetadata) => {
  const current = getVideos();
  const updated = [video, ...current];
  saveVideos(updated);
};

export const getContacts = (): Contact[] => {
  const stored = localStorage.getItem(CRM_STORAGE_KEY);
  if (!stored) {
    localStorage.setItem(CRM_STORAGE_KEY, JSON.stringify(MOCK_CONTACTS));
    return MOCK_CONTACTS;
  }
  return JSON.parse(stored);
};

export const getVideoById = (id: string): VideoMetadata | undefined => {
  return getVideos().find(v => v.id === id);
};

export const getFavorites = (): string[] => {
  const stored = localStorage.getItem(FAVORITES_STORAGE_KEY);
  if (!stored) return [];
  return JSON.parse(stored);
};

export const toggleFavorite = (videoId: string): boolean => {
  const favorites = getFavorites();
  const index = favorites.indexOf(videoId);
  let isFav = false;
  if (index >= 0) {
    favorites.splice(index, 1);
  } else {
    favorites.push(videoId);
    isFav = true;
  }
  localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites));
  return isFav;
};

export const isFavorite = (videoId: string): boolean => {
  return getFavorites().includes(videoId);
};

export const flushStorage = () => {
    localStorage.removeItem(VIDEO_STORAGE_KEY);
    localStorage.removeItem(CRM_STORAGE_KEY);
    localStorage.removeItem(FAVORITES_STORAGE_KEY);
    window.location.reload();
};