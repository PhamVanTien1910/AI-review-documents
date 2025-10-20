import { analyzeDocumentNode } from './nodes';

export interface ReviewState {
  documentText?: string;
  documentName?: string;
  previousReview?: string | null;
  review?: string;
  improvementNotes?: string;
}

export class ReviewGraph {
  async invoke(initialState: ReviewState): Promise<ReviewState> {
    const result = await analyzeDocumentNode(initialState);
    return result;
  }
}

export const reviewGraph = new ReviewGraph();