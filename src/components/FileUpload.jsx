import { useState, useRef, useCallback } from 'react';
import { Upload, FileCheck, X } from 'lucide-react';
import { validateFile } from '../services/fileParser';
import { formatFileSize } from '../utils/formatters';
import { FILE_CONFIG } from '../utils/constants';
import { useAnalysisContext } from '../context/AnalysisContext';
import './FileUpload.css';

export default function FileUpload({ label, onFileSelect, accept, file, id }) {
  const [isDragOver, setIsDragOver] = useState(false);
  const [error, setError] = useState(null);
  const inputRef = useRef(null);
  const { state } = useAnalysisContext();
  const isAnalyzing = state.status === 'analyzing';

  const handleFile = useCallback(
    (selectedFile) => {
      setError(null);
      const validation = validateFile(selectedFile);
      if (!validation.valid) {
        setError(validation.error);
        return;
      }
      onFileSelect(selectedFile);
    },
    [onFileSelect]
  );

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) handleFile(droppedFile);
  };

  const handleInputChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) handleFile(selectedFile);
  };

  const removeFile = (e) => {
    e.stopPropagation();
    onFileSelect(null);
    setError(null);
    if (inputRef.current) inputRef.current.value = '';
  };

  const zoneClasses = [
    'file-upload-zone',
    isDragOver && 'dragover',
    file && 'has-file',
    isAnalyzing && file && 'scanning',
  ].filter(Boolean).join(' ');

  return (
    <div className="file-upload">
      <div
        id={id}
        className={zoneClasses}
        onClick={() => !file && !isAnalyzing && inputRef.current?.click()}
        onDragOver={!isAnalyzing ? handleDragOver : undefined}
        onDragLeave={!isAnalyzing ? handleDragLeave : undefined}
        onDrop={!isAnalyzing ? handleDrop : undefined}
        role="button"
        tabIndex={0}
        aria-label={label || 'Upload file'}
        style={{ cursor: isAnalyzing ? 'default' : 'pointer' }}
      >
        {isAnalyzing && file && <div className="laser-scanner" />}
        
        {file ? (
          <div className="file-upload-info" style={{ position: 'relative', zIndex: 1 }}>
            <div className="file-upload-icon">
              <FileCheck size={24} />
            </div>
            <div className="file-upload-info-details">
              <div className="file-upload-info-name">{file.name}</div>
              <div className="file-upload-info-size">{formatFileSize(file.size)}</div>
            </div>
            {!isAnalyzing && (
              <button
                className="file-upload-remove"
                onClick={removeFile}
                aria-label="Remove file"
              >
                <X size={18} />
              </button>
            )}
          </div>
        ) : (
          <>
            <div className="file-upload-icon">
              <Upload size={24} />
            </div>
            <div className="file-upload-text">
              <strong>Click to upload</strong> or drag and drop
            </div>
            <div className="file-upload-formats">
              PDF, DOCX, or TXT • Max {FILE_CONFIG.maxSizeMB}MB
            </div>
          </>
        )}
      </div>

      {error && (
        <p style={{ color: 'var(--error)', fontSize: 'var(--text-xs)', marginTop: 'var(--space-2)' }}>
          {error}
        </p>
      )}

      <input
        ref={inputRef}
        type="file"
        accept={accept || FILE_CONFIG.acceptString}
        onChange={handleInputChange}
        className="file-upload-hidden"
        aria-hidden="true"
        disabled={isAnalyzing}
      />
    </div>
  );
}
