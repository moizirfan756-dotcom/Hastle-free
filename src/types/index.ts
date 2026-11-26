export type ToolCategory = 'image' | 'text' | 'calculators' | 'pdf' | 'developer';

export interface ToolInstruction {
  step: number;
  title: string;
  description: string;
}

export interface ToolUseCase {
  title: string;
  description: string;
}

export interface ToolFaq {
  question: string;
  answer: string;
}

export interface ToolItem {
  id: string;
  name: string;
  slug: string;
  route: string;
  category: ToolCategory;
  categoryName: string;
  shortDescription: string;
  fullDescription: string;
  keywords: string[];
  icon: string;
  status: 'active' | 'coming-soon';
  badge?: string;
  supportedFormats?: string[];
  instructions: ToolInstruction[];
  useCases: ToolUseCase[];
  faqs: ToolFaq[];
  technicalNotes?: string[];
}

export interface CategoryInfo {
  id: ToolCategory;
  name: string;
  slug: string;
  description: string;
  icon: string;
  toolCount: number;
}
