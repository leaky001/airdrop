import React from 'react';
import { useMerkleTree } from './hooks/useMerkleTree';
import Header from './components/Header';
import AddressInput from './components/AddressInput';
import ResultsCard from './components/ResultsCard';
import InfoCard from './components/InfoCard';
import './App.css';

/**
 * Main App Component
 * 
 * This is the root component that manages the overall application state
 * and coordinates between the Merkle tree logic and UI components.
 */
function App() {
  const {
    merkleTree,
    merkleRoot,
    isLoading,
    error,
    checkEligibility,
    isChecking,
    result
  } = useMerkleTree();

  return (
    <div className="app">
      <div className="container">
        {/* Header Section */}
        <Header />

        {/* Main Content */}
        <main className="main-content">
          {/* Input Card */}
          <AddressInput 
            onCheckEligibility={checkEligibility}
            isLoading={isChecking}
          />

          {/* Results Card */}
          {result && (
            <ResultsCard 
              result={result}
              merkleRoot={merkleRoot}
            />
          )}

          {/* Educational Section */}
          <InfoCard />

          {/* Error Display */}
          {error && (
            <div className="card error-card">
              <h3>⚠️ Error</h3>
              <p>{error}</p>
            </div>
          )}

          {/* Loading State */}
          {isLoading && (
            <div className="card loading-card">
              <div className="spinner"></div>
              <p>Initializing Merkle tree...</p>
            </div>
          )}
        </main>

        {/* Footer */}
        <footer className="footer">
          <p>Built with ❤️ for Web3 education - React Version</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
