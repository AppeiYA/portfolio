export interface Experience {
  id: string;
  role: string;
  company: string;
  companyUrl?: string;
  location: string;
  period: string;
  startDate: string;
  endDate: string;
  type: 'Full-time' | 'Contract' | 'Internship';
  releaseTag: string; // e.g. "v1.2.0" for GitHub release aesthetic
  summary: string;
  responsibilities: string[];
  technologies: string[];
}
