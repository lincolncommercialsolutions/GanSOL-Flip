"use client";

import { useState } from "react";
import { useConnection, useWallet } from "@solana/wallet-adapter-react";
import { LAMPORTS_PER_SOL, PublicKey, SystemProgram, Transaction } from "@solana/web3.js";
import { GameState, MatchStatus, Player } from "@/types/game";

interface WaitingRoomProps {
  publicKey: string;
  onGameStateChange: (state: GameState) => void;
}

export default function WaitingRoom({
  publicKey,
  onGameStateChange,
}: WaitingRoomProps) {
  const { connection } = useConnection();
  const wallet = useWallet();
  const [stake, setStake] = useState<string>("1.0");
  const [isSearching, setIsSearching] = useState(false);
  const [balance, setBalance] = useState<number | null>(null);

  // Get wallet balance
  const getBalance = async () => {
    if (!wallet.publicKey) return;
    try {
      const bal = await connection.getBalance(wallet.publicKey);
      setBalance(bal / LAMPORTS_PER_SOL);
    } catch (error) {
      console.error("Error fetching balance:", error);
    }
  };

  // Load balance on mount
  useState(() => {
    getBalance();
  });

  const handleFindMatch = async () => {
    const stakeAmount = parseFloat(stake);
    if (stakeAmount < 1) {
      alert("Minimum stake is 1 SOL");
      return;
    }

    if (balance !== null && stakeAmount > balance) {
      alert("Insufficient balance");
      return;
    }

    setIsSearching(true);

    // Simulate finding a match (in a real app, this would connect to a matchmaking server)
    setTimeout(() => {
      const opponent: Player = {
        publicKey: "SimulatedOpponent" + Math.random().toString(36).substring(7),
        stake: stakeAmount,
        ready: false,
      };

      const currentPlayer: Player = {
        publicKey: publicKey,
        stake: stakeAmount,
        ready: false,
      };

      onGameStateChange({
        status: MatchStatus.READY,
        players: [currentPlayer, opponent],
        stake: stakeAmount,
      });
    }, 2000);
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-white mb-2">Enter the Arena</h2>
        <p className="text-gray-300">Set your stake and find an opponent</p>
      </div>

      {/* Balance Display */}
      <div className="bg-white/5 rounded-lg p-4 text-center border border-white/10">
        <p className="text-gray-400 text-sm mb-1">Your Balance</p>
        <p className="text-2xl font-bold text-white">
          {balance !== null ? `${balance.toFixed(4)} SOL` : "Loading..."}
        </p>
        <button
          onClick={getBalance}
          className="text-purple-400 hover:text-purple-300 text-sm mt-2"
        >
          Refresh
        </button>
      </div>

      {/* Stake Input */}
      <div className="space-y-2">
        <label className="block text-white font-medium">
          Stake Amount (SOL)
        </label>
        <input
          type="number"
          min="1"
          step="0.1"
          value={stake}
          onChange={(e) => setStake(e.target.value)}
          className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white text-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
          disabled={isSearching}
        />
        <p className="text-gray-400 text-sm">
          Minimum: 1 SOL • Potential win: {(parseFloat(stake || "0") * 2).toFixed(2)} SOL
        </p>
      </div>

      {/* Find Match Button */}
      <button
        onClick={handleFindMatch}
        disabled={isSearching}
        className="w-full py-4 bg-gradient-to-r from-gray-700 to-gray-600 hover:from-gray-600 hover:to-gray-500 text-white font-bold rounded-lg text-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isSearching ? (
          <span className="flex items-center justify-center gap-2">
            <span className="animate-spin">⚡</span>
            Finding opponent...
          </span>
        ) : (
          "Find Match"
        )}
      </button>

      {/* Info */}
      <div className="bg-gray-500/10 border border-gray-500/30 rounded-lg p-4">
        <h3 className="text-gray-300 font-semibold mb-2">How it works:</h3>
        <ul className="text-gray-300 text-sm space-y-1">
          <li>• Set your stake (minimum 1 SOL)</li>
          <li>• Get matched with another player</li>
          <li>• Both players confirm they're ready</li>
          <li>• Coin is flipped - 50/50 chance</li>
          <li>• Winner takes the full pot (2x stake)</li>
        </ul>
      </div>
    </div>
  );
}
