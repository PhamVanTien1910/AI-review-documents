import { Injectable } from '@nestjs/common';
import * as fs from 'fs/promises';
import * as path from 'path';
import { ReviewResult } from '../dto/review-result.dto';

@Injectable()
export class ReviewRepository {
  private filePath = path.join(process.cwd(), process.env.DATABASE_FILE || 'reviews.json');

  async getAllReviews(): Promise<ReviewResult[]> {
    try {
      const data = await fs.readFile(this.filePath, 'utf-8');
      return JSON.parse(data);
    } catch {
      return [];
    }
  }

  async getReviewsByDocumentName(documentName: string): Promise<ReviewResult[]> {
    const all = await this.getAllReviews();
    return all.filter((r) => r.documentName === documentName);
  }

  async saveReview(review: ReviewResult): Promise<ReviewResult> {
    const all = await this.getAllReviews();
    all.push(review);
    await fs.writeFile(this.filePath, JSON.stringify(all, null, 2));
    return review;
  }

  async getLatestReview(documentName: string): Promise<ReviewResult | null> {
    const reviews = await this.getReviewsByDocumentName(documentName);
    return reviews.length > 0 ? reviews[reviews.length - 1] : null;
  }
}