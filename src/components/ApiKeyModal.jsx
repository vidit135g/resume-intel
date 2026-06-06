import { useState } from 'react';
import { Key, CheckCircle, XCircle, Loader2, Eye, EyeOff } from 'lucide-react';
import { useAnalysisContext } from '../context/AnalysisContext';
import { validateApiKey } from '../services/gemini';
import './ApiKeyModal.css';

export default function ApiKeyModal({ isOpen, onClose }) {
  const { state, dispatch } = useAnalysisContext();
  const [key, setKey] = useState(state.apiKey);
  const [showKey, setShowKey] = useState(false);
  const [validationStatus, setValidationStatus] = useState(null); // null | 'loading' | 'success' | 'error'
  const [errorMessage, setErrorMessage] = useState('');

  if (!isOpen) return null;

  const handleSave = async () => {
    if (!key.trim()) {
      setValidationStatus('error');
      setErrorMessage('Please enter an API key.');
      return;
    }

    setValidationStatus('loading');
    const result = await validateApiKey(key.trim());

    if (result.valid) {
      setValidationStatus('success');
      dispatch({ type: 'SET_API_KEY', payload: key.trim() });
      setTimeout(onClose, 1000);
    } else {
      setValidationStatus('error');
      setErrorMessage(result.error);
    }
  };

  const handleClear = () => {
    setKey('');
    dispatch({ type: 'SET_API_KEY', payload: '' });
    setValidationStatus(null);
  };

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-content" role="dialog" aria-modal="true" aria-label="API Key Configuration">
        <div className="modal-header">
          <div className="modal-icon">
            <Key size={22} />
          </div>
          <div>
            <div className="modal-title">API Configuration</div>
            <div className="modal-subtitle">Connect your Gemini API key</div>
          </div>
        </div>

        <div className="modal-body">
          <div className="modal-input-group">
            <label className="modal-label" htmlFor="api-key-input">
              Gemini API Key
            </label>
            <div style={{ position: 'relative' }}>
              <input
                id="api-key-input"
                type={showKey ? 'text' : 'password'}
                className="input"
                placeholder="AIza..."
                value={key}
                onChange={(e) => {
                  setKey(e.target.value);
                  setValidationStatus(null);
                }}
                onKeyDown={(e) => e.key === 'Enter' && handleSave()}
                style={{ paddingRight: '40px' }}
                autoFocus
              />
              <button
                type="button"
                onClick={() => setShowKey(!showKey)}
                style={{
                  position: 'absolute',
                  right: '12px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none',
                  border: 'none',
                  color: 'var(--text-tertiary)',
                  cursor: 'pointer',
                  padding: '4px',
                }}
                aria-label={showKey ? 'Hide API key' : 'Show API key'}
              >
                {showKey ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            <p className="modal-hint">
              Get your API key from{' '}
              <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener noreferrer">
                Google AI Studio
              </a>
              . Your key is stored locally in your browser and never sent to any third-party server.
            </p>
          </div>

          {validationStatus && (
            <div className={`modal-status ${validationStatus}`}>
              {validationStatus === 'loading' && (
                <>
                  <Loader2 size={16} className="spin-icon" style={{ animation: 'spin 1s linear infinite' }} />
                  Validating API key...
                </>
              )}
              {validationStatus === 'success' && (
                <>
                  <CheckCircle size={16} />
                  API key validated successfully!
                </>
              )}
              {validationStatus === 'error' && (
                <>
                  <XCircle size={16} />
                  {errorMessage}
                </>
              )}
            </div>
          )}

          <div className="modal-actions">
            <button className="btn btn-secondary" onClick={key ? handleClear : onClose}>
              {key ? 'Clear' : 'Cancel'}
            </button>
            <button
              className="btn btn-primary"
              onClick={handleSave}
              disabled={validationStatus === 'loading'}
            >
              {validationStatus === 'loading' ? 'Validating...' : 'Save & Connect'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
