import { Controller, Post, Get, Body, Param } from '@nestjs/common';
import { CreateReviewDto } from '../dto/create-review.dto';
import { ReviewResult } from '../dto/review-result.dto';
import { ReviewService } from '../services/review.service';

@Controller('api/reviews')
export class ReviewController {
  constructor(private reviewService: ReviewService) {}

  @Post('generate')
  async generateReview(@Body() createReviewDto: CreateReviewDto): Promise<ReviewResult> {
    return this.reviewService.generateReview(createReviewDto);
  }

  @Get('history/:documentName')
  async getReviewHistory(@Param('documentName') documentName: string): Promise<ReviewResult[]> {
    return this.reviewService.getReviewHistory(decodeURIComponent(documentName));
  }

  @Get()
  async getAllReviews(): Promise<ReviewResult[]> {
    return this.reviewService.getAllReviews();
  }
}