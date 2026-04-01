export interface FormData {
  productName: string;
  productCategory: string;
  productDescription: string;
  goals: string[];
  budget: string;
  platforms: string[];
}

export interface PersonaSegment {
  name: string;
  age: string;
  gender: string;
  income: string;
  occupation: string;
  interests: string[];
  painPoints: string[];
  channels: string[];
  copyAngle: string;
  matchScore: number;
  emoji: string;
  color: string;
}

export interface PersonaData {
  segments: PersonaSegment[];
  summary: string;
  totalReach: string;
  bestPlatform: string;
  topInsight: string;
}
