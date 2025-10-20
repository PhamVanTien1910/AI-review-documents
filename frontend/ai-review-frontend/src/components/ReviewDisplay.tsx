import type { FC } from 'react';
import ReactMarkdown from 'react-markdown';
import type { ReviewResult } from '../types';
import '../styles/ReviewDisplay.css';

interface ReviewDisplayProps {
  review: ReviewResult;
}

const ReviewDisplay: FC<ReviewDisplayProps> = ({ review }) => {
  const formattedDate = new Date(review.timestamp).toLocaleString();

  return (
    <div className="review-card">
      <div className="review-header">
        <h2>Review Result</h2>
        <span className="version-badge">Version {review.version}</span>
      </div>

      <div className="review-meta">
        <p>
          <strong>Document:</strong> {review.documentName}
        </p>
        <p>
          <strong>Generated:</strong> {formattedDate}
        </p>
        {review.improvementNotes && (
          <p>
            <strong>Notes:</strong> {review.improvementNotes}
          </p>
        )}
      </div>

      <div className="review-content">
        <ReactMarkdown>{review.review}</ReactMarkdown>
      </div>
    </div>
  );
};

export default ReviewDisplay;