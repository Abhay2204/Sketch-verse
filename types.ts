export interface Artwork {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  year: string;
  medium: string;
  tags: string[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export enum SectionId {
  HOME = 'home',
  GALLERY = 'gallery',
  PROCESS = 'process',
  SERVICES = 'services',
  ABOUT = 'about',
  CHAT = 'chat',
}