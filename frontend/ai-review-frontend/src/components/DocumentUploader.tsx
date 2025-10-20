import { useState } from 'react';
import type { FC, FormEvent, ChangeEvent } from 'react';
import '../styles/DocumentUploader.css';

interface DocumentUploaderProps {
  onSubmit: (documentText: string, documentName: string) => Promise<void>;
  loading: boolean;
}

const DocumentUploader: FC<DocumentUploaderProps> = ({ onSubmit, loading }) => {
  const [documentText, setDocumentText] = useState<string>('');
  const [documentName, setDocumentName] = useState<string>('My Document');
  const [uploadMode, setUploadMode] = useState<'text' | 'file'>('text');

  const handleTextChange = (e: ChangeEvent<HTMLTextAreaElement>): void => {
    setDocumentText(e.target.value);
  };

  const handleNameChange = (e: ChangeEvent<HTMLInputElement>): void => {
    setDocumentName(e.target.value);
  };

  const handleFileUpload = (e: ChangeEvent<HTMLInputElement>): void => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const content = event.target?.result as string;
        setDocumentText(content);
        setDocumentName(file.name);
      };
      reader.readAsText(file);
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    if (documentText.trim() === '') {
      alert('Please enter or upload a document');
      return;
    }
    await onSubmit(documentText, documentName);
  };

  return (
    <div className="uploader-card">
      <h2>Upload Document</h2>

      <div className="mode-selector">
        <button
          className={uploadMode === 'text' ? 'active' : ''}
          onClick={() => setUploadMode('text')}
        >
          Paste Text
        </button>
        <button
          className={uploadMode === 'file' ? 'active' : ''}
          onClick={() => setUploadMode('file')}
        >
          Upload File
        </button>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="documentName">Document Name:</label>
          <input
            type="text"
            id="documentName"
            value={documentName}
            onChange={handleNameChange}
            placeholder="Enter document name"
          />
        </div>

        {uploadMode === 'text' ? (
          <div className="form-group">
            <label htmlFor="documentText">Document Content:</label>
            <textarea
              id="documentText"
              value={documentText}
              onChange={handleTextChange}
              placeholder="Paste your document content here..."
              rows={8}
            />
          </div>
        ) : (
          <div className="form-group">
            <label htmlFor="fileInput">Select File (TXT, MD, etc.):</label>
            <input
              type="file"
              id="fileInput"
              onChange={handleFileUpload}
              accept=".txt,.md,.pdf,.docx"
            />
          </div>
        )}

        <button type="submit" disabled={loading} className="submit-btn">
          {loading ? 'Analyzing...' : 'Generate Review'}
        </button>
      </form>
    </div>
  );
};

export default DocumentUploader;