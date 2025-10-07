import React, { useState } from 'react';
import './AddressInput.css';

/**
 * AddressInput Component
 * 
 * Handles user input for Ethereum addresses and triggers eligibility checks.
 * Features input validation, loading states, and keyboard support.
 */
const AddressInput = ({ onCheckEligibility, isLoading }) => {
  const [address, setAddress] = useState('');

  /**
   * Handle form submission
   */
  const handleSubmit = (e) => {
    e.preventDefault();
    if (address.trim() && !isLoading) {
      onCheckEligibility(address.trim());
    }
  };

  /**
   * Handle Enter key press
   */
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSubmit(e);
    }
  };

  return (
    <div className="card input-card">
      <h2>Check Your Eligibility</h2>
      <form onSubmit={handleSubmit} className="input-group">
        <label htmlFor="address-input">Ethereum Address</label>
        <input
          type="text"
          id="address-input"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="0x1234...abcd"
          className="address-input"
          onKeyPress={handleKeyPress}
          disabled={isLoading}
        />
        <button 
          type="submit" 
          className="check-button"
          disabled={!address.trim() || isLoading}
        >
          <span className="button-text">
            {isLoading ? 'Checking...' : 'Check Eligibility'}
          </span>
          {isLoading && <div className="spinner"></div>}
        </button>
      </form>
    </div>
  );
};

export default AddressInput;
