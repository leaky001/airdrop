import React, { useState } from 'react';
import './ResultsCard.css';

/**
 * ResultsCard Component
 * 
 * Displays the results of the eligibility check, including success/error states,
 * token amounts, Merkle proofs, and the Merkle root.
 */
const ResultsCard = ({ result, merkleRoot }) => {
  const [copySuccess, setCopySuccess] = useState(false);

  /**
   * Copy the Merkle proof to clipboard
   */
  const copyProof = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(result.proof, null, 2));
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    } catch (error) {
      console.error('Failed to copy proof:', error);
      // Fallback for older browsers
      const textArea = document.createElement('textarea');
      textArea.value = JSON.stringify(result.proof, null, 2);
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    }
  };

  if (result.type === 'success') {
    return (
      <div className="card results-card">
        <div className="success-card">
          <h3>✅ Eligible for Airdrop!</h3>
          <div className="amount">
            You can claim {result.amount} {result.tokenSymbol}
          </div>
        </div>

        <div className="proof-section">
          <h4>🔐 Merkle Proof</h4>
          <div className="proof-display">
            {JSON.stringify(result.proof, null, 2)}
          </div>
          <button 
            className={`copy-button ${copySuccess ? 'copied' : ''}`}
            onClick={copyProof}
          >
            {copySuccess ? 'Copied!' : 'Copy Proof'}
          </button>
        </div>

        <div className="merkle-root">
          <strong>Merkle Root:</strong><br />
          {merkleRoot}
        </div>

        <button className="claim-button" disabled>
          Claim Tokens
        </button>
      </div>
    );
  }

  if (result.type === 'not-eligible') {
    return (
      <div className="card results-card">
        <div className="error-card">
          <h3>❌ Not Eligible</h3>
          <p>This address is not included in the airdrop whitelist.</p>
        </div>
      </div>
    );
  }

  if (result.type === 'error') {
    return (
      <div className="card results-card">
        <div className="error-card">
          <h3>⚠️ Error</h3>
          <p>{result.message}</p>
        </div>
      </div>
    );
  }

  return null;
};

export default ResultsCard;
