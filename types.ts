
export enum Role {
  USER = 'user',
  AI = 'ai',
}

export enum ModelType {
  NEXUS = 'nexus',
  NEXUS_PRO = 'nexus_pro',
  NEXUS_GRAND = 'nexus_grand',
}

export enum UserTier {
  FREE = 'free',
  PRO = 'pro',
  GRAND = 'grand',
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
  modelType?: ModelType;
}

export interface UserProfile {
  name: string;
  email: string;
  picture: string;
}
