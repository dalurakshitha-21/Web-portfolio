
export interface Skill {
  name: string;
  category: string;
  color: string;
  imageUrl: string;
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
  score?: string;
}

export interface Certification {
  title: string;
  organization: string;
  date: string;
  imageUrl: string;
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  responsibilities: string[];
  skills: string[];
}
