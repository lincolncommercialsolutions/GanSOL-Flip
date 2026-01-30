"use client";

import { useState } from "react";
import Image from "next/image";
import { GameState, MatchStatus } from "@/types/game";

interface GameArenaProps {
  gameState: GameState;
  onGameStateChange: (state: GameState) => void;
}

export default function GameArena({
  gameState,
  onGameStateChange,
}: GameArenaProps) {
  const [isReady, setIsReady] = useState(false);
  const [opponentReady, setOpponentReady] = useState(false);
  const [isFlipping, setIsFlipping] = useState(false);

  const currentPlayer = gameState.players[0];
  const opponent = gameState.players[1];

  const handleReady = () => {
    setIsReady(true);

    // Simulate opponent getting ready
    setTimeout(() => {
      setOpponentReady(true);
    }, 1500);
  };

  const handleFlip = () => {
    setIsFlipping(true);

    // Simulate coin flip animation and result
    setTimeout(() => {
      const winner = Math.random() < 0.5 ? currentPlayer : opponent;
      onGameStateChange({
        ...gameState,
        status: MatchStatus.FINISHED,
        winner: winner.publicKey,
        winAmount: gameState.stake * 2,
      });
    }, 3000);
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-white mb-2">Match Found!</h2>
        <p className="text-gray-300">Total Pot: {(gameState.stake * 2).toFixed(2)} SOL</p>
      </div>

      {/* Players Display */}
      <div className="grid grid-cols-2 gap-4">
        {/* Current Player */}
        <div className={`bg-white/10 rounded-lg p-4 border-2 ${isReady ? 'border-green-500' : 'border-white/20'}`}>
          <p className="text-gray-400 text-sm mb-1">You</p>
          <p className="text-white font-mono text-sm truncate">
            {currentPlayer.publicKey.slice(0, 8)}...{currentPlayer.publicKey.slice(-8)}
          </p>
          <p className="text-xl font-bold text-gray-300 mt-2">
            {currentPlayer.stake} SOL
          </p>
          <div className="mt-3">
            {isReady ? (
              <span className="text-green-400 flex items-center gap-2">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                Ready
              </span>
            ) : (
              <span className="text-gray-400">Waiting...</span>
            )}
          </div>
        </div>

        {/* Opponent */}
        <div className={`bg-white/10 rounded-lg p-4 border-2 ${opponentReady ? 'border-green-500' : 'border-white/20'}`}>
          <p className="text-gray-400 text-sm mb-1">Opponent</p>
          <p className="text-white font-mono text-sm truncate">
            {opponent.publicKey.slice(0, 8)}...{opponent.publicKey.slice(-8)}
          </p>
          <p className="text-xl font-bold text-gray-400 mt-2">
            {opponent.stake} SOL
          </p>
          <div className="mt-3">
            {opponentReady ? (
              <span className="text-green-400 flex items-center gap-2">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                Ready
              </span>
            ) : (
              <span className="text-gray-400">Waiting...</span>
            )}
          </div>
        </div>
      </div>

      {/* Coin Animation */}
      {isFlipping && (
        <div className="flex justify-center py-8">
          <div className="coin-flip relative" style={{ width: '120px', height: '120px' }}>
            <Image 
              src="/goosecoin.png" 
              alt="Coin front" 
              width={120} 
              height={120} 
              className="absolute top-0 left-0"
            />
            <Image 
              src="/goosecoin-back.png" 
              alt="Coin back" 
              width={120} 
              height={120} 
              className="absolute top-0 left-0 coin-back"
            />
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="space-y-3">
        {!isReady ? (
          <button
            onClick={handleReady}
            className="w-full py-4 bg-green-600 hover:bg-green-700 text-white font-bold rounded-lg text-lg transition-all"
          >
            I'm Ready
          </button>
        ) : !opponentReady ? (
          <div className="text-center py-4">
            <p className="text-yellow-400 flex items-center justify-center gap-2">
              <span className="animate-pulse">⏳</span>
              Waiting for opponent...
            </p>
          </div>
        ) : !isFlipping ? (
          <button
            onClick={handleFlip}
            className="w-full py-4 bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white font-bold rounded-lg text-lg transition-all animate-pulse flex items-center justify-center gap-2"
          >
            <Image src="/goosecoin.png" alt="Coin" width={24} height={24} className="inline-block" />
            FLIP THE COIN!
          </button>
        ) : (
          <div className="text-center py-4">
            <p className="text-white text-xl font-bold">Flipping...</p>
          </div>
        )}
      </div>
    </div>
  );
}
