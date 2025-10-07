import React from 'react';
import './InfoCard.css';

/**
 * InfoCard Component
 * 
 * Displays educational information about Merkle roots and proofs
 * to help users understand how the airdrop verification works.
 */
const InfoCard = () => {
  return (
    <div className="card info-card">
      <h3>🔍 How It Works</h3>
      <div className="info-grid">
        <div className="info-item">
          <h4>Merkle Root</h4>
          <p>
            Think of this as a unique ID for our entire airdrop list. It's a single code that proves 
            no one has tampered with who's eligible or how much they get.
          </p>
        </div>
        <div className="info-item">
          <h4>Merkle Proof</h4>
          <p>
            This is your personal ticket! It's a special code that proves <strong>your</strong> address 
            is on the list and how much you can claim, without showing anyone else's details.
          </p>
        </div>
      </div>
    </div>
  );
};

export default InfoCard;
