export interface ReviewResult {
  id: string;
  documentName: string;
  documentText: string;
  review: string;
  improvementNotes: string;
  timestamp: string;
  version: number;
}

export interface CreateReviewDto {
  documentText: string;
  documentName?: string;
}

export interface ApiResponse<T> {
  data?: T;
  error?: string;
  message?: string;
}