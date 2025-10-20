import axios from 'axios';
import type { AxiosInstance } from 'axios';
import type { ReviewResult, CreateReviewDto } from '../types';

class ReviewApiService {
  private api: AxiosInstance;

  constructor() {
    this.api = axios.create({
      baseURL: 'http://localhost:3001/api/reviews',
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }

  async generateReview(payload: CreateReviewDto): Promise<ReviewResult> {
    try {
      const response = await this.api.post<ReviewResult>('/generate', payload);
      return response.data;
    } catch (error) {
      throw new Error(
        error instanceof Error ? error.message : 'Failed to generate review'
      );
    }
  }

  async getReviewHistory(documentName: string): Promise<ReviewResult[]> {
    try {
      const response = await this.api.get<ReviewResult[]>(
        `/history/${encodeURIComponent(documentName)}`
      );
      return response.data;
    } catch (error) {
      throw new Error(
        error instanceof Error ? error.message : 'Failed to fetch review history'
      );
    }
  }

  async getAllReviews(): Promise<ReviewResult[]> {
    try {
      const response = await this.api.get<ReviewResult[]>('/');
      return response.data;
    } catch (error) {
      throw new Error(
        error instanceof Error ? error.message : 'Failed to fetch reviews'
      );
    }
  }
}

export const reviewApi = new ReviewApiService();