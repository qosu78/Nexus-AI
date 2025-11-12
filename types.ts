export enum Role {
  USER = 'user',
  AI = 'ai',
}

export interface Source {
  title: string;
  uri: string;
}

export interface ChatMessage {
  id: string;
  role: Role;
  text: string;
  sources?: Source[];
}

// FIX: Add UserProfile interface
export interface UserProfile {
  name: string;
  email: string;
  picture: string;
}
