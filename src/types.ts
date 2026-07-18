export interface GiftIdea {
  id: string;
  name: string;
  description: string;
  price: string;
}

export interface GeneratorParams {
  relationship?: string;
  age?: number;
  budget?: number;
  interests?: string;
  occasion?: string;
}

export interface CategoryData {
  title: string;
  description: string;
  slug: string;
  preset: GeneratorParams;
}
