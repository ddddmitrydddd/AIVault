export type AppCategory =
  | 'Creative'
  | 'Visual & Design'
  | 'Audio & Video'
  | 'Learning & Study'
  | 'Research'
  | 'Code & Build'
  | 'Productivity'
  | 'Open Models';

export type AppTask =
  | 'Write & Brainstorm'
  | 'Learn & Study'
  | 'Read Papers & PDFs'
  | 'Images & Vector'
  | 'Audio & Music'
  | 'Video & Motion'
  | 'Code & Build'
  | 'Notes & Decks'
  | '3D & Spatial'
  | 'Local & Offline';

export type AppModality = 'Text' | 'Image' | 'Audio' | 'Video' | 'PDF/Docs' | 'Code' | '3D';

export type AccessFilter = 'all' | 'no-signup' | 'fully-free' | 'saved';

export type SortMode = 'curated' | 'name-asc' | 'no-signup-first';

export type ViewMode = 'grid' | 'index';

export type MainTab = 'discover' | 'deck' | 'stacks';

export type DeckMode = 'curated' | 'gems';

export type MatchGoal =
  | 'writing'
  | 'study'
  | 'visuals'
  | 'media'
  | 'coding'
  | 'research';

export interface AiApp {
  id: string;
  name: string;
  url: string;
  category: AppCategory;
  freeAllowance: string;
  accountRequired: string;
  hasOptionalPro: boolean;
  points: string[];
  previewImage: string;
  kind: 'Web App' | 'Open Space';
  tasks: AppTask[];
  modality: AppModality;
}

export interface ProjectStack {
  id: string;
  title: string;
  goal: string;
  steps: string[];
  appIds: string[];
}

export interface CreativeBrief {
  id: string;
  title: string;
  challenge: string;
  timebox: string;
  slotRoles: readonly string[];
  slotTasks: readonly AppTask[];
}
