import { Injectable } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
import { ReviewResult } from '../dto/review-result.dto';
import { CreateReviewDto } from '../dto/create-review.dto';
import { ReviewRepository } from '../repositories/review.repository';
import { reviewGraph } from '../../langgraph/graph';

@Injectable()
export class ReviewService {
  constructor(private reviewRepository: ReviewRepository) {}

  async generateReview(createReviewDto: CreateReviewDto): Promise<ReviewResult> {
    const { documentText, documentName = 'Unnamed Document' } = createReviewDto;

    const previousReview = await this.reviewRepository.getLatestReview(documentName);
    const previousReviewText = previousReview ? previousReview.review : null;

    const input = {
      documentText,
      documentName,
      previousReview: previousReviewText,
    };

    const result = await reviewGraph.invoke(input);

    const review: ReviewResult = {
      id: uuidv4(),
      documentName,
      documentText,
      review: result.review || 'No review generated',
      improvementNotes: result.improvementNotes || 'No improvement notes available',
      timestamp: new Date().toISOString(),
      version: (previousReview?.version || 0) + 1,
    };

    return this.reviewRepository.saveReview(review);
  }

  async getReviewHistory(documentName: string): Promise<ReviewResult[]> {
    return this.reviewRepository.getReviewsByDocumentName(documentName);
  }

  async getAllReviews(): Promise<ReviewResult[]> {
    return this.reviewRepository.getAllReviews();
  }
}