import { useState, useEffect } from 'react';
import { AnalysisProvider, useAnalysisContext } from './context/AnalysisContext';
import Header from './components/Header';
import ApiKeyModal from './components/ApiKeyModal';
import LoadingOverlay from './components/LoadingOverlay';
import LandingPage from './pages/LandingPage';
import UploadPage from './pages/UploadPage';
import DashboardPage from './pages/DashboardPage';

function AppContent() {
  const { state } = useAnalysisContext();
  const [showApiKeyModal, setShowApiKeyModal] = useState(false);

  useEffect(() => {
    document.body.className = `theme-${state.theme}`;
  }, [state.theme]);

  const renderPage = () => {
    switch (state.currentPage) {
      case 'upload':
        return <UploadPage />;
      case 'analysis':
        return (
          <LoadingOverlay
            progress={state.progress}
            step={state.currentStep}
            error={state.error}
          />
        );
      case 'dashboard':
        return <DashboardPage />;
      case 'landing':
      default:
        return <LandingPage />;
    }
  };

  return (
    <div className={`theme-container theme-${state.theme}`} style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', transition: 'background-color 0.4s ease, color 0.4s ease' }}>
      <Header onOpenApiKey={() => setShowApiKeyModal(true)} />
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {renderPage()}
      </main>
      <ApiKeyModal
        isOpen={showApiKeyModal}
        onClose={() => setShowApiKeyModal(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <AnalysisProvider>
      <AppContent />
    </AnalysisProvider>
  );
}
