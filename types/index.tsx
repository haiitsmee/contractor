export interface Service {
  slug: string;
  title: string;
  short_description: string;
  long_description: string; 
  category_label?: string; 
  image: string;
  features: string[];
  testimonial_text?: string; 
  testimonial_author?: string; 
}

export interface Portfolio {
  slug: string;
  title: string;
  category: string;
  description: string;
  image: string;
  location: string;
  year: string;
  client_name?: string;
  specifications: string[];
  gallery: string[];
}

export interface Testimonial {
  id: number;
  name: string;
  avatar: string;
  text: string;
}