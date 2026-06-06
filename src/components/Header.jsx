import { Brain, Key, RotateCcw, Sun, Moon } from 'lucide-react';
import { useAnalysisContext } from '../context/AnalysisContext';
import './Header.css';

export default function Header({ onOpenApiKey }) {
  const { state, dispatch } = useAnalysisContext();
  const hasKey = !!state.apiKey;

  return (
    <header className="header">
      <div className="header-inner">
        <div
          className="header-brand"
          onClick={() => dispatch({ type: 'SET_PAGE', payload: 'landing' })}
          role="button"
          tabIndex={0}
          aria-label="Go to homepage"
        >
          <div className="header-logo">
            <Brain size={18} />
          </div>
        </div>

        <div className="header-actions">
          {state.status === 'complete' && (
            <button
              className="btn btn-ghost btn-sm"
              onClick={() => {
                dispatch({ type: 'RESET_ALL' });
                dispatch({ type: 'SET_PAGE', payload: 'landing' });
              }}
              aria-label="Start new analysis"
            >
              <RotateCcw size={14} />
              New Analysis
            </button>
          )}

          <div className={`header-api-status ${hasKey ? 'connected' : 'disconnected'}`}>
            <span className="header-api-dot" />
            <span>{hasKey ? 'API Connected' : 'No API Key'}</span>
          </div>

          <button
            className="btn btn-ghost btn-icon"
            onClick={onOpenApiKey}
            aria-label="Configure API key"
            title="API Key Settings"
          >
            <Key size={18} />
          </button>

          <button
            className="btn btn-ghost btn-icon theme-toggle-btn"
            onClick={() => dispatch({ type: 'TOGGLE_THEME' })}
            aria-label={state.theme === 'dark' ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
            title={state.theme === 'dark' ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
          >
            {state.theme === 'dark' ? <Sun size={18} className="theme-toggle-icon" /> : <Moon size={18} className="theme-toggle-icon" />}
          </button>
        </div>
      </div>
    </header>
  );
}
