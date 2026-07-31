export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  correctFeedback: string;
  wrongFeedback: string;
}

export interface BoyfriendPackage {
  id: number;
  name: string;
  badge: string;
  contents: string[];
}

export interface OpenWhenMessage {
  id: string;
  title: string;
  emoji: string;
  subtitle: string;
  letter: string;
}

export interface ScrapbookPhoto {
  id: number;
  url: string;
  caption: string;
  rotation: number;
  location?: string;
  sticker?: string;
}

export interface BucketListItem {
  id: number;
  title: string;
  category: "Dates" | "Places" | "Food" | "Random things" | "Someday";
  completed: boolean;
  notes?: string;
}

export interface Achievement {
  id: number;
  title: string;
  description: string;
  icon: string;
  unlockedDate: string;
  rarity: string;
}

export interface SupportOption {
  id: string;
  label: string;
  emoji: string;
  message: string;
  actionText?: string;
}

export interface SiteConfig {
  girlfriendName: string;
  boyfriendName: string;
  anniversaryDate: string;
  couplePhoto: string;
  girlfriendPhotos: ScrapbookPhoto[];
  quizQuestions: QuizQuestion[];
  reasons: string[];
  boyfriendPackages: BoyfriendPackage[];
  openWhenMessages: OpenWhenMessage[];
  bucketList: BucketListItem[];
  achievements: Achievement[];
  supportOptions: SupportOption[];
  seriousLetter: {
    heading: string;
    subheading: string;
    paragraphs: string[];
  };
  finalMessage: {
    teaser: string;
    question: string;
    subheadline: string;
    acceptedMessage: string;
    yesButtonText: string;
    definitelyYesButtonText: string;
  };
  audio: {
    songTitle: string;
    songArtist: string;
    songUrl: string;
    voiceNoteUrl: string;
    voiceNoteDuration: string;
  };
}
