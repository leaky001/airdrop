/**
 * useMerkleTree Custom Hook
 * 
 * This custom hook manages the Merkle tree state and provides methods
 * for checking eligibility. It encapsulates all the Merkle tree logic
 * and provides a clean interface for React components.
 */

import { useState, useEffect, useCallback } from 'react';
import { 
    buildMerkleTree, 
    findWhitelistEntry, 
    generateProof, 
    verifyProof, 
    validateAddress,
    TOKEN_SYMBOL 
} from '../utils/merkleUtils';

/**
 * Custom hook for managing Merkle tree operations
 * 
 * @returns {Object} - Object containing state and methods for Merkle tree operations
 */
export const useMerkleTree = () => {
    // State management
    const [merkleTree, setMerkleTree] = useState(null);
    const [merkleRoot, setMerkleRoot] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isChecking, setIsChecking] = useState(false);
    const [result, setResult] = useState(null);

    /**
     * Initialize the Merkle tree when the component mounts
     */
    useEffect(() => {
        const initializeMerkleTree = async () => {
            try {
                console.log('🚀 Initializing Airdrop Eligibility Checker...');
                setError(null);
                
                // Build the Merkle tree from the whitelist
                const { merkleTree: tree, merkleRoot: root } = buildMerkleTree();
                
                setMerkleTree(tree);
                setMerkleRoot(root);
                
                console.log('✅ Initialization complete!');
                
            } catch (err) {
                console.error('❌ Initialization failed:', err);
                setError('Failed to initialize the application. Please refresh the page.');
            } finally {
                setIsLoading(false);
            }
        };

        initializeMerkleTree();
    }, []);

    /**
     * Check if an address is eligible for the airdrop
     * 
     * @param {string} inputAddress - The Ethereum address to check
     */
    const checkEligibility = useCallback(async (inputAddress) => {
        if (!merkleTree || !merkleRoot) {
            setError('Merkle tree not initialized. Please wait and try again.');
            return;
        }

        setIsChecking(true);
        setError(null);
        setResult(null);

        try {
            console.log(`🔍 Checking eligibility for: ${inputAddress}`);
            
            // Validate the input address
            const validation = validateAddress(inputAddress);
            if (!validation.isValid) {
                setResult({
                    type: 'error',
                    message: validation.error
                });
                return;
            }

            const normalizedAddress = validation.normalizedAddress;
            console.log(`📍 Normalized address: ${normalizedAddress}`);
            
            // Find the address in the whitelist
            const whitelistEntry = findWhitelistEntry(normalizedAddress);
            
            if (!whitelistEntry) {
                console.log('❌ Address not found in whitelist');
                setResult({
                    type: 'not-eligible',
                    message: 'This address is not included in the airdrop whitelist.'
                });
                return;
            }
            
            console.log(`✅ Address found in whitelist with amount: ${whitelistEntry.amount}`);
            
            // Generate the Merkle proof
            const proof = generateProof(merkleTree, normalizedAddress, whitelistEntry.amount);
            
            // Verify the proof
            const isValid = verifyProof(merkleTree, proof, normalizedAddress, whitelistEntry.amount, merkleRoot);
            
            if (!isValid) {
                console.error('❌ Merkle proof verification failed');
                setResult({
                    type: 'error',
                    message: 'Proof verification failed. Please try again.'
                });
                return;
            }
            
            console.log('✅ Merkle proof verification successful');
            console.log('📋 Proof:', proof);
            
            // Show success results
            setResult({
                type: 'success',
                address: normalizedAddress,
                amount: whitelistEntry.amount,
                tokenSymbol: TOKEN_SYMBOL,
                proof: proof,
                merkleRoot: merkleRoot
            });
            
        } catch (err) {
            console.error('❌ Error checking eligibility:', err);
            setResult({
                type: 'error',
                message: 'An error occurred while checking eligibility. Please try again.'
            });
        } finally {
            setIsChecking(false);
        }
    }, [merkleTree, merkleRoot]);

    /**
     * Clear the current result
     */
    const clearResult = useCallback(() => {
        setResult(null);
        setError(null);
    }, []);

    /**
     * Reset the hook to initial state
     */
    const reset = useCallback(() => {
        setMerkleTree(null);
        setMerkleRoot(null);
        setIsLoading(true);
        setError(null);
        setIsChecking(false);
        setResult(null);
    }, []);

    return {
        // State
        merkleTree,
        merkleRoot,
        isLoading,
        error,
        isChecking,
        result,
        
        // Methods
        checkEligibility,
        clearResult,
        reset
    };
};
