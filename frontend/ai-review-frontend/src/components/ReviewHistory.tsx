import { useState, type FC } from 'react';
import ReactMarkdown from 'react-markdown';
import type { ReviewResult } from '../types';
import '../styles/ReviewHistory.css';

interface ReviewHistoryProps {
  reviews: ReviewResult[];
  documentName: string;
}

const ReviewHistory: FC<ReviewHistoryProps> = ({ reviews, documentName }) => {
  const [expandedIndex, setExpandedIndex] = useState<number>(reviews.length - 1);

  const toggleExpanded = (index: number): void => {
    setExpandedIndex(expandedIndex === index ? -1 : index);
  };

  return (
    <div className="history-card">
      <h2>Review History</h2>
      <p className="history-subtitle">
        {documentName} ({reviews.length} version{reviews.length > 1 ? 's' : ''})
      </p>

      <div className="history-list">
        {reviews.map((review, index) => (
          <div key={review.id} className="history-item">
            <button
              className={`history-header ${expandedIndex === index ? 'expanded' : ''}`}
              onClick={() => toggleExpanded(index)}
              type="button"
            >
              <span className="version-label">v{review.version}</span>
              <span className="timestamp">
                {new Date(review.timestamp).toLocaleDateString()}
              </span>
              <span className="expand-icon">{expandedIndex === index ? '▼' : '▶'}</span>
            </button>

            {expandedIndex === index && (
              <div className="history-content">
                <ReactMarkdown>{review.review}</ReactMarkdown>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReviewHistory;