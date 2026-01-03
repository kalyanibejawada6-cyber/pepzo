export type InterviewRole = {
  id: string;
  name: string;
  description: string;
  imageId: string;
  questions: string[];
};

export type InterviewProgress = {
  date: string;
  role: string;
  question: string;
  strengths: number;
  weaknesses: number;
};
