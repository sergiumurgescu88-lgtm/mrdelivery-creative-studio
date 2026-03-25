export interface VideoConcept {
  id: string;
  title: string;
  location: string;
  duration: string;
  featureFocus: string;
  prompt: string;
  mood: string;
}

export interface AppFeature {
  category: string;
  items: string[];
}

export interface ProductionStyle {
  name: string;
  description: string;
}

export enum ViewState {
  LIBRARY = 'LIBRARY',
  GENERATOR = 'GENERATOR',
  FEATURES = 'FEATURES',
  PROTOTYPE = 'PROTOTYPE',
  ABOUT = 'ABOUT'
}