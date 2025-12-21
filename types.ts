
export interface CareerWin {
  metric: string;
  description: string;
  context: string;
}

export interface WhitePaper {
  id: string;
  title: string;
  subtitle: string;
  summary: string[];
  keyOutcomes: string[];
  methodology: {
    step: string;
    details: string;
  }[];
  fullText?: string;
  impactIcon?: string;
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  bullets: string[];
  location: string;
}

export interface Message {
  role: 'user' | 'model';
  text: string;
  isThinking?: boolean;
}
