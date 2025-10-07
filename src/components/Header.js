import React from 'react';
import './Header.css';

/**
 * Header Component
 * 
 * Displays the main title and subtitle for the Airdrop Eligibility Checker.
 * Features a gradient background with glassmorphism effect.
 */
const Header = () => {
  return (
    <header className="header">
      <div className="header-content">
        <h1 className="title">🎁 Airdrop Eligibility Checker</h1>
        <p className="subtitle">
          Check if your Ethereum address is eligible for our token airdrop using Merkle Tree verification
        </p>
      </div>
    </header>
  );
};

export default Header;
