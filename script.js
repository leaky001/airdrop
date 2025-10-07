/*
 * Airdrop Eligibility Checker - Main Logic
 * 
 * This script handles:
 * 1. Creating a sample whitelist of eligible addresses and token amounts
 * 2. Building a Merkle tree from the whitelist using proper Solidity-compatible hashing
 * 3. Generating Merkle proofs for eligible addresses
 * 4. Verifying user input against the Merkle tree
 * 5. Displaying results in the UI
 */

// Configuration
const TOKEN_SYMBOL = 'MYT'; // Token symbol for display

// Sample whitelist - in production, this would come from your backend
// Note: In real projects, amounts are usually expressed in smallest token units (e.g., 18 decimals)
// For this demo, we use whole tokens for simplicity
const whitelist = [
    { address: "0x1234567890123456789012345678901234567890", amount: 100 },
    { address: "0x2345678901234567890123456789012345678901", amount: 250 },
    { address: "0x3456789012345678901234567890123456789012", amount: 50 },
    { address: "0x4567890123456789012345678901234567890123", amount: 500 },
    { address: "0x5678901234567890123456789012345678901234", amount: 75 },
    { address: "0x6789012345678901234567890123456789012345", amount: 300 }
];

// Global variables
let merkleTree = null;
let merkleRoot = null;

// DOM elements
const addressInput = document.getElementById('address-input');
const checkButton = document.getElementById('check-btn');
const resultsCard = document.getElementById('results-card');
const resultsContent = document.getElementById('results-content');
const buttonText = checkButton.querySelector('.button-text');
const spinner = checkButton.querySelector('.spinner');

/**
 * Initialize the application
 * This function runs when the page loads and sets up the Merkle tree
 */
async function initialize() {
    try {
        console.log('🚀 Initializing Airdrop Eligibility Checker...');
        
        // Build the Merkle tree from the whitelist
        await buildMerkleTree();
        
        // Log the Merkle root for debugging
        console.log('📊 Merkle Root:', merkleRoot);
        console.log('✅ Initialization complete!');
        
    } catch (error) {
        console.error('❌ Initialization failed:', error);
        showError('Failed to initialize the application. Please refresh the page.');
    }
}

/**
 * Build the Merkle tree from the whitelist
 * This is the core function that creates the tree structure
 */
async function buildMerkleTree() {
    console.log('🌳 Building Merkle tree...');
    
    // Step 1: Create leaves from the whitelist
    // Each leaf is a hash of (address, amount) using Solidity-compatible hashing
    const leaves = [];
    
    for (const entry of whitelist) {
        // Use ethers.utils.solidityKeccak256 for Solidity-compatible hashing
        // This ensures the hash matches what would be generated in a smart contract
        const leafHash = ethers.utils.solidityKeccak256(
            ['address', 'uint256'], 
            [entry.address, entry.amount]
        );
        
        // Convert hex string to Buffer for merkletreejs
        // Remove '0x' prefix and convert to Buffer
        const leafBuffer = Buffer.from(leafHash.slice(2), 'hex');
        
        leaves.push(leafBuffer);
        
        console.log(`📝 Created leaf for ${entry.address}: ${leafHash}`);
    }
    
    // Step 2: Build the Merkle tree
    // Using keccak256 hash function and sortPairs for deterministic ordering
    merkleTree = new MerkleTree(leaves, ethers.utils.keccak256, {
        sortPairs: true // This ensures deterministic tree structure
    });
    
    // Step 3: Get the Merkle root
    merkleRoot = merkleTree.getHexRoot();
    
    console.log(`🌳 Merkle tree built with ${leaves.length} leaves`);
    console.log(`🔑 Merkle root: ${merkleRoot}`);
}

/**
 * Check if an address is eligible for the airdrop
 * This function handles the main eligibility verification logic
 */
async function checkEligibility() {
    const inputAddress = addressInput.value.trim();
    
    // Validate input
    if (!inputAddress) {
        showError('Please enter an Ethereum address');
        return;
    }
    
    // Basic Ethereum address validation
    if (!ethers.utils.isAddress(inputAddress)) {
        showError('Please enter a valid Ethereum address');
        return;
    }
    
    // Show loading state
    setLoadingState(true);
    
    try {
        console.log(`🔍 Checking eligibility for: ${inputAddress}`);
        
        // Normalize the address (convert to checksum format)
        const normalizedAddress = ethers.utils.getAddress(inputAddress);
        console.log(`📍 Normalized address: ${normalizedAddress}`);
        
        // Find the address in the whitelist
        const whitelistEntry = whitelist.find(entry => 
            ethers.utils.getAddress(entry.address) === normalizedAddress
        );
        
        if (!whitelistEntry) {
            console.log('❌ Address not found in whitelist');
            showNotEligible();
            return;
        }
        
        console.log(`✅ Address found in whitelist with amount: ${whitelistEntry.amount}`);
        
        // Generate the leaf hash for this address and amount
        const leafHash = ethers.utils.solidityKeccak256(
            ['address', 'uint256'], 
            [normalizedAddress, whitelistEntry.amount]
        );
        
        // Convert to Buffer for merkletreejs
        const leafBuffer = Buffer.from(leafHash.slice(2), 'hex');
        
        // Generate the Merkle proof
        const proof = merkleTree.getHexProof(leafBuffer);
        
        // Verify the proof
        const isValid = merkleTree.verify(proof, leafBuffer, merkleRoot);
        
        if (!isValid) {
            console.error('❌ Merkle proof verification failed');
            showError('Proof verification failed. Please try again.');
            return;
        }
        
        console.log('✅ Merkle proof verification successful');
        console.log('📋 Proof:', proof);
        
        // Show success results
        showEligible(whitelistEntry.amount, proof);
        
    } catch (error) {
        console.error('❌ Error checking eligibility:', error);
        showError('An error occurred while checking eligibility. Please try again.');
    } finally {
        setLoadingState(false);
    }
}

/**
 * Show loading state in the UI
 */
function setLoadingState(loading) {
    if (loading) {
        checkButton.disabled = true;
        buttonText.textContent = 'Checking...';
        spinner.classList.remove('hidden');
    } else {
        checkButton.disabled = false;
        buttonText.textContent = 'Check Eligibility';
        spinner.classList.add('hidden');
    }
}

/**
 * Display success results for eligible addresses
 */
function showEligible(amount, proof) {
    const proofJson = JSON.stringify(proof, null, 2);
    
    resultsContent.innerHTML = `
        <div class="success-card">
            <h3>✅ Eligible for Airdrop!</h3>
            <div class="amount">You can claim ${amount} ${TOKEN_SYMBOL}</div>
        </div>
        
        <div class="proof-section">
            <h4>🔐 Merkle Proof</h4>
            <div class="proof-display" id="proof-display">${proofJson}</div>
            <button class="copy-button" onclick="copyProof()">Copy Proof</button>
        </div>
        
        <div class="merkle-root">
            <strong>Merkle Root:</strong><br>
            ${merkleRoot}
        </div>
        
        <button class="claim-button" disabled>
            Claim Tokens
        </button>
    `;
    
    resultsCard.classList.remove('hidden');
}

/**
 * Display not eligible message
 */
function showNotEligible() {
    resultsContent.innerHTML = `
        <div class="error-card">
            <h3>❌ Not Eligible</h3>
            <p>This address is not included in the airdrop whitelist.</p>
        </div>
    `;
    
    resultsCard.classList.remove('hidden');
}

/**
 * Display error message
 */
function showError(message) {
    resultsContent.innerHTML = `
        <div class="error-card">
            <h3>⚠️ Error</h3>
            <p>${message}</p>
        </div>
    `;
    
    resultsCard.classList.remove('hidden');
}

/**
 * Copy the Merkle proof to clipboard
 */
async function copyProof() {
    const proofDisplay = document.getElementById('proof-display');
    const copyButton = document.querySelector('.copy-button');
    
    try {
        await navigator.clipboard.writeText(proofDisplay.textContent);
        copyButton.textContent = 'Copied!';
        copyButton.classList.add('copied');
        
        setTimeout(() => {
            copyButton.textContent = 'Copy Proof';
            copyButton.classList.remove('copied');
        }, 2000);
    } catch (error) {
        console.error('Failed to copy proof:', error);
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = proofDisplay.textContent;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        
        copyButton.textContent = 'Copied!';
        copyButton.classList.add('copied');
        
        setTimeout(() => {
            copyButton.textContent = 'Copy Proof';
            copyButton.classList.remove('copied');
        }, 2000);
    }
}

/**
 * Handle Enter key press in the address input
 */
function handleKeyPress(event) {
    if (event.key === 'Enter' && !checkButton.disabled) {
        checkEligibility();
    }
}

// Event listeners
document.addEventListener('DOMContentLoaded', initialize);
checkButton.addEventListener('click', checkEligibility);
addressInput.addEventListener('keypress', handleKeyPress);

// Make functions available globally for HTML onclick handlers
window.copyProof = copyProof;
