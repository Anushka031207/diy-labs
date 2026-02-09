
import { Template, CanvasAsset } from './types';

export const COLORS = {
  primary: '#e87d6b',
  secondary: '#8bb7b3',
  accent: '#f4c47b',
  paper: '#fdfaf6',
  ink: '#2a2a2a',
};

export const PALETTES = [
  ['#2a2a2a', '#e87d6b', '#8bb7b3', '#f4c47b', '#b38bb7'],
  ['#4a5568', '#f56565', '#48bb78', '#ecc94b', '#ed64a1'],
  ['#1a365d', '#bee3f8', '#63b3ed', '#2c5282', '#2b6cb0'],
];

export const FONTS = [
  'DM Sans',
  'Caveat',
  'Indie Flower',
  'Patrick Hand',
  'serif',
  'sans-serif'
];

export const MOCK_TEMPLATES: Template[] = [
  {
    id: 't1',
    artist_id: 'a1',
    artist_name: 'Sketchy Sarah',
    title: 'Vintage Paper Doll',
    template_type: 'Paper Doll',
    preview_image: '',
  },
  {
    id: 't2',
    artist_id: 'a2',
    artist_name: 'Bearly Drawing',
    title: 'Singing Bear Serenade',
    template_type: 'Singing Bear',
    preview_image: '',
  },
  {
    id: 't3',
    artist_id: 'a1',
    artist_name: 'Sketchy Sarah',
    title: 'Sunset Photobooth',
    template_type: 'Photobooth',
    preview_image: '',
  },
  {
    id: 't4',
    artist_id: 'a3',
    artist_name: 'Crafty Chris',
    title: 'Button Mania',
    template_type: 'DIY Button',
    preview_image: '',
  }
];

export const STICKERS: CanvasAsset[] = [
  { id: 's1', name: 'Heart', type: 'sticker', url: 'https://api.iconify.design/lucide:heart.svg?color=red' },
  { id: 's2', name: 'Star', type: 'sticker', url: 'https://api.iconify.design/lucide:star.svg?color=gold' },
  { id: 's3', name: 'Tape', type: 'sticker', url: 'https://api.iconify.design/lucide:sticky-note.svg?color=tan' },
  { id: 's4', name: 'Smile', type: 'sticker', url: 'https://api.iconify.design/lucide:smile.svg?color=orange' },
  { id: 's5', name: 'Cloud', type: 'sticker', url: 'https://api.iconify.design/lucide:cloud.svg?color=lightblue' },
];

export const BACKGROUNDS: CanvasAsset[] = [
  { id: 'b1', name: 'Grid Paper', type: 'background', url: 'https://www.transparenttextures.com/patterns/notebook.png' },
  { id: 'b2', name: 'Crumpled', type: 'background', url: 'https://www.transparenttextures.com/patterns/pinstripe.png' },
  { id: 'b3', name: 'Natural', type: 'background', url: 'https://www.transparenttextures.com/patterns/paper-fibers.png' },
  { id: 'b4', name: 'Cardboard', type: 'background', url: 'https://www.transparenttextures.com/patterns/cardboard-flat.png' },
  { id: 'b5', name: 'Canvas', type: 'background', url: 'https://www.transparenttextures.com/patterns/white-diamond-dark.png' },
];
