"use client";

import { GameState } from "@/types/game";
import { useWallet } from "@solana/wallet-adapter-react";
import Image from "next/image";

interface GameResultProps {
  gameState: GameState;
  onReset: () => void;
}

export default function GameResult({ gameState, onReset }: GameResultProps) {
  const { publicKey } = useWallet();
  const isWinner = gameState.winner === publicKey?.toString();

  return (
    <div className="space-y-6 text-center">
      {/* Result Animation */}
      <div className="py-8">
        <div className={`mb-4 flex justify-center ${isWinner ? 'animate-bounce' : ''}`}>
          <Image 
            src={isWinner ? "/win.png" : "/lose.png"} 
            alt={isWinner ? "You won!" : "You lost"} 
            width={120} 
            height={120}
          />
        </div>
        <h2 className={`text-4xl font-bold mb-2 ${isWinner ? 'text-green-400' : 'text-red-400'}`}>
          {isWinner ? "You Won!" : "You Lost"}
        </h2>
        <p className="text-gray-300 text-lg">
          {isWinner
            ? `You won ${gameState.winAmount?.toFixed(2)} SOL!`
            : `Better luck next time!`}
        </p>
      </div>

      {/* Game Summary */}
      <div className="bg-white/5 rounded-lg p-6 border border-white/10">
        <h3 className="text-white font-semibold mb-4">Game Summary</h3>
        <div className="space-y-2 text-gray-300">
          <div className="flex justify-between">
            <span>Total Pot:</span>
            <span className="font-bold">{(gameState.stake * 2).toFixed(2)} SOL</span>
          </div>
          <div className="flex justify-between">
            <span>Your Stake:</span>
            <span>{gameState.stake.toFixed(2)} SOL</span>
          </div>
          <div className="flex justify-between">
            <span>Result:</span>
            <span className={isWinner ? 'text-green-400' : 'text-red-400'}>
              {isWinner ? `+${gameState.stake.toFixed(2)} SOL` : `-${gameState.stake.toFixed(2)} SOL`}
            </span>
          </div>
        </div>
      </div>

      {/* Winner Info */}
      <div className="bg-white/5 rounded-lg p-4 border border-white/10">
        <p className="text-gray-400 text-sm mb-1">Winner</p>
        <p className="text-white font-mono text-sm">
          {gameState.winner?.slice(0, 8)}...{gameState.winner?.slice(-8)}
        </p>
      </div>

      {/* Play Again Button */}
      <button
        onClick={onReset}
        className="w-full py-4 bg-gradient-to-r from-gray-700 to-gray-600 hover:from-gray-600 hover:to-gray-500 text-white font-bold rounded-lg text-lg transition-all"
      >
        Play Again
      </button>

      {/* Motivational Message */}
      <p className="text-gray-400 text-sm">
        {isWinner
          ? "Great job! Ready for another round?"
          : "Every flip is a new chance. Try again!"}
      </p>
    </div>
  );
}
