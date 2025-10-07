/**
 * Merkle Tree Utilities
 * 
 * This module contains utility functions for working with Merkle trees,
 * including whitelist management, leaf creation, and proof generation.
 */

import { ethers } from 'ethers';
// We'll implement a simple Merkle tree without external dependencies

// Configuration
export const TOKEN_SYMBOL = 'MYT'; // Token symbol for display

// Sample whitelist - in production, this would come from your backend
// Note: In real projects, amounts are usually expressed in smallest token units (e.g., 18 decimals)
// For this demo, we use whole tokens for simplicity
export const whitelist = [
    { address: "0x1234567890123456789012345678901234567890", amount: 100 },
    { address: "0x2345678901234567890123456789012345678901", amount: 250 },
    { address: "0x3456789012345678901234567890123456789012", amount: 50 },
    { address: "0x4567890123456789012345678901234567890123", amount: 500 },
    { address: "0x5678901234567890123456789012345678901234", amount: 75 },
    { address: "0x6789012345678901234567890123456789012345", amount: 300 },
    { address: "0x7890123456789012345678901234567890123456", amount: 150 },
    { address: "0x8901234567890123456789012345678901234567", amount: 400 },
    { address: "0x9012345678901234567890123456789012345678", amount: 200 },
    { address: "0x0123456789012345678901234567890123456789", amount: 600 },
    { address: "0xabcdef1234567890abcdef1234567890abcdef12", amount: 350 },
    { address: "0xbcdef1234567890abcdef1234567890abcdef123", amount: 180 },
    { address: "0xcdef1234567890abcdef1234567890abcdef1234", amount: 420 },
    { address: "0xdef1234567890abcdef1234567890abcdef12345", amount: 90 },
    { address: "0xef1234567890abcdef1234567890abcdef123456", amount: 320 },
    { address: "0xf1234567890abcdef1234567890abcdef1234567", amount: 110 },
    { address: "0x9876543210987654321098765432109876543210", amount: 280 },
    { address: "0x8765432109876543210987654321098765432109", amount: 160 },
    { address: "0x7654321098765432109876543210987654321098", amount: 450 },
    { address: "0x6543210987654321098765432109876543210987", amount: 70 },
    { address: "0x5432109876543210987654321098765432109876", amount: 380 },
    { address: "0x4321098765432109876543210987654321098765", amount: 130 },
    { address: "0x3210987654321098765432109876543210987654", amount: 290 },
    { address: "0x2109876543210987654321098765432109876543", amount: 80 },
    { address: "0x1098765432109876543210987654321098765432", amount: 340 },
    { address: "0x0987654321098765432109876543210987654321", amount: 120 },
    { address: "0x987654321098765432109876543210987654321a", amount: 260 },
    { address: "0x876543210987654321098765432109876543210b", amount: 190 },
    { address: "0x765432109876543210987654321098765432109c", amount: 410 },
    { address: "0x654321098765432109876543210987654321098d", amount: 60 }
];

/**
 * Create a leaf hash from an address and amount
 * Uses Solidity-compatible hashing to ensure compatibility with smart contracts
 * 
 * @param {string} address - Ethereum address
 * @param {number} amount - Token amount
 * @returns {string} - Hex string of the leaf hash
 */
export const createLeafHash = (address, amount) => {
    return ethers.utils.solidityKeccak256(
        ['address', 'uint256'], 
        [address, amount]
    );
};

/**
 * Simple Merkle Tree implementation
 */
class SimpleMerkleTree {
    constructor(leaves) {
        this.leaves = leaves;
        this.tree = this.buildTree(leaves);
    }

    buildTree(leaves) {
        if (leaves.length === 0) return [];
        if (leaves.length === 1) return [leaves[0]];

        const tree = [...leaves];
        let level = leaves;

        while (level.length > 1) {
            const nextLevel = [];
            for (let i = 0; i < level.length; i += 2) {
                const left = level[i];
                const right = i + 1 < level.length ? level[i + 1] : left;
                
                // Properly combine hex strings by removing 0x prefix and concatenating
                const leftHex = left.startsWith('0x') ? left.slice(2) : left;
                const rightHex = right.startsWith('0x') ? right.slice(2) : right;
                const combined = left < right ? leftHex + rightHex : rightHex + leftHex;
                const hash = ethers.utils.keccak256('0x' + combined);
                nextLevel.push(hash);
                tree.push(hash);
            }
            level = nextLevel;
        }

        return tree;
    }

    getRoot() {
        return this.tree[this.tree.length - 1];
    }

    getHexRoot() {
        return this.getRoot();
    }

    getProof(leaf) {
        const proof = [];
        let index = this.leaves.indexOf(leaf);
        
        if (index === -1) return proof;

        let level = this.leaves;

        while (level.length > 1) {
            const nextLevel = [];
            for (let i = 0; i < level.length; i += 2) {
                const left = level[i];
                const right = i + 1 < level.length ? level[i + 1] : left;
                
                if (i === index || (i + 1 === index && i + 1 < level.length)) {
                    proof.push(i === index ? right : left);
                }
                
                // Properly combine hex strings by removing 0x prefix and concatenating
                const leftHex = left.startsWith('0x') ? left.slice(2) : left;
                const rightHex = right.startsWith('0x') ? right.slice(2) : right;
                const combined = left < right ? leftHex + rightHex : rightHex + leftHex;
                const hash = ethers.utils.keccak256('0x' + combined);
                nextLevel.push(hash);
            }
            
            index = Math.floor(index / 2);
            level = nextLevel;
        }

        return proof;
    }

    getHexProof(leaf) {
        return this.getProof(leaf);
    }

    verify(proof, leaf, root) {
        let computedHash = leaf;
        
        for (const proofElement of proof) {
            // Properly combine hex strings by removing 0x prefix and concatenating
            const leftHex = computedHash.startsWith('0x') ? computedHash.slice(2) : computedHash;
            const rightHex = proofElement.startsWith('0x') ? proofElement.slice(2) : proofElement;
            const combined = computedHash < proofElement ? leftHex + rightHex : rightHex + leftHex;
            computedHash = ethers.utils.keccak256('0x' + combined);
        }
        
        return computedHash === root;
    }
}

/**
 * Build a Merkle tree from the whitelist
 * 
 * @returns {Object} - Object containing the Merkle tree and root
 */
export const buildMerkleTree = () => {
    console.log('🌳 Building Merkle tree...');
    
    // Step 1: Create leaves from the whitelist
    const leaves = [];
    
    for (const entry of whitelist) {
        // Use Solidity-compatible hashing
        const leafHash = createLeafHash(entry.address, entry.amount);
        
        leaves.push(leafHash);
        
        console.log(`📝 Created leaf for ${entry.address}: ${leafHash}`);
    }
    
    // Step 2: Build the Merkle tree using our simple implementation
    const merkleTree = new SimpleMerkleTree(leaves);
    
    // Step 3: Get the Merkle root
    const merkleRoot = merkleTree.getHexRoot();
    
    console.log(`🌳 Merkle tree built with ${leaves.length} leaves`);
    console.log(`🔑 Merkle root: ${merkleRoot}`);
    
    return { merkleTree, merkleRoot };
};

/**
 * Find a whitelist entry by address
 * 
 * @param {string} address - Ethereum address to search for
 * @returns {Object|null} - Whitelist entry or null if not found
 */
export const findWhitelistEntry = (address) => {
    const normalizedAddress = ethers.utils.getAddress(address);
    return whitelist.find(entry => 
        ethers.utils.getAddress(entry.address) === normalizedAddress
    ) || null;
};

/**
 * Generate a Merkle proof for an address and amount
 * 
 * @param {Object} merkleTree - The Merkle tree instance
 * @param {string} address - Ethereum address
 * @param {number} amount - Token amount
 * @returns {Array} - Array of proof hashes
 */
export const generateProof = (merkleTree, address, amount) => {
    // Generate the leaf hash for this address and amount
    const leafHash = createLeafHash(address, amount);
    
    // Generate the Merkle proof
    return merkleTree.getHexProof(leafHash);
};

/**
 * Verify a Merkle proof
 * 
 * @param {Object} merkleTree - The Merkle tree instance
 * @param {Array} proof - Array of proof hashes
 * @param {string} address - Ethereum address
 * @param {number} amount - Token amount
 * @param {string} merkleRoot - The Merkle root to verify against
 * @returns {boolean} - True if proof is valid
 */
export const verifyProof = (merkleTree, proof, address, amount, merkleRoot) => {
    // Generate the leaf hash for this address and amount
    const leafHash = createLeafHash(address, amount);
    
    // Verify the proof
    return merkleTree.verify(proof, leafHash, merkleRoot);
};

/**
 * Validate an Ethereum address
 * 
 * @param {string} address - Address to validate
 * @returns {Object} - Validation result with isValid boolean and normalized address
 */
export const validateAddress = (address) => {
    try {
        if (!address || typeof address !== 'string') {
            return { isValid: false, error: 'Address is required' };
        }
        
        if (!ethers.utils.isAddress(address)) {
            return { isValid: false, error: 'Please enter a valid Ethereum address' };
        }
        
        const normalizedAddress = ethers.utils.getAddress(address);
        return { isValid: true, normalizedAddress };
        
    } catch (error) {
        return { isValid: false, error: 'Invalid address format' };
    }
};
