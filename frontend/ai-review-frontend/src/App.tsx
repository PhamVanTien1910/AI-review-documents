import { useState, type FC } from 'react';
import './App.css';
import DocumentUploader from './components/DocumentUploader';
import ReviewDisplay from './components/ReviewDisplay';
import ReviewHistory from './components/ReviewHistory';
import type { ReviewResult } from './types';
import { reviewApi } from './services/api';

const App: FC = () => {
  const [currentReview, setCurrentReview] = useState<ReviewResult | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [documentName, setDocumentName] = useState<string>('');
  const [reviewHistory, setReviewHistory] = useState<ReviewResult[]>([]);

  const handleDocumentSubmit = async (documentText: string, name: string): Promise<void> => {
    setLoading(true);
    setError(null);
    setDocumentName(name);

    try {
      const review = await reviewApi.generateReview({
        documentText,
        documentName: name,
      });
      setCurrentReview(review);

      const history = await reviewApi.getReviewHistory(name);
      setReviewHistory(history);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An error occurred';
      setError(errorMessage);
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>📄 AI Document Reviewer</h1>
         <p className="text-gray-600">Developed by <span className="font-medium text-blue-600">TienPham</span></p>
      </header>

      <div className="app-container">
        <div className="left-panel">
          <DocumentUploader onSubmit={handleDocumentSubmit} loading={loading} />

          {error && <div className="error-message">{error}</div>}

          {loading && <div className="loading-spinner">Analyzing document...</div>}

          {currentReview && <ReviewDisplay review={currentReview} />}
        </div>

        <div className="right-panel">
          {reviewHistory.length > 0 && (
            <ReviewHistory reviews={reviewHistory} documentName={documentName} />
          )}
        </div>
      </div>
    </div>
  );
};

export default App;