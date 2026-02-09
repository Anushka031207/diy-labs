
export type UserRole = 'user' | 'artist';

export interface User {
  id: string;
  name: string;
  role: UserRole;
}

export type TemplateType = 'Paper Doll' | 'Singing Bear' | 'DIY Button' | 'Photobooth';

export interface Template {
  id: string;
  artist_id: string;
  artist_name: string;
  title: string;
  preview_image: string;
  template_type: TemplateType;
  canvas_state?: string; // JSON string of FabricJS state
}

export interface Project {
  id: string;
  template_id: string | null;
  user_id: string;
  canvas_state: string; // JSON string
  created_at: number;
  message?: string;
  artist_name?: string;
  audio_url?: string; // New field for attached audio
}

export interface CanvasAsset {
  id: string;
  type: 'sticker' | 'background';
  url: string;
  name: string;
}
