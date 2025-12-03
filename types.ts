export enum Branch {
  CSE = 'Computer Science',
  ECE = 'Electronics & Comm',
  MECH = 'Mechanical',
  CIVIL = 'Civil',
  EEE = 'Electrical',
  AIML = 'AI & ML'
}

export interface Note {
  id: string;
  title: string;
  subject: string;
  branch: Branch;
  semester: number;
  year: number;
  price: number;
  rating: number;
  author: string;
  description: string;
  coverImage: string;
  chapters: string[];
  pages: number;
  previewUrl?: string;
}

export interface CartItem extends Note {
  quantity: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  purchasedNoteIds: string[];
}

export interface FilterState {
  search: string;
  branch: Branch | 'All';
  semester: number | 'All';
}