"use client";

import { useWallet } from "@solana/wallet-adapter-react";
import { WalletMultiButton } from "@solana/wallet-adapter-react-ui";
import { useEffect, useState } from "react";
import Image from "next/image";
import { GameState, MatchStatus } from "@/types/game";
import WaitingRoom from "./WaitingRoom";
import GameArena from "./GameArena";
import GameResult from "./GameResult";

export default function GameBoard() {
  const { publicKey, connected } = useWallet();
  const [gameState, setGameState] = useState<GameState>({
    status: MatchStatus.WAITING,
    players: [],
    stake: 0,
  });

  useEffect(() => {
    if (!connected) {
      setGameState({
        status: MatchStatus.WAITING,
        players: [],
        stake: 0,
      });
    }
  }, [connected]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-white mb-4 flex items-center justify-center gap-3">
            <Image src="/goosecoin.png" alt="Coin" width={120} height={120} className="inline-block" />
            GanSOL-Flip
          </h1>
          <p className="text-gray-300 text-lg">
            Connect your Phantom wallet, stake SOL, and flip for double or
            nothing!
          </p>
        </div>

        {/* Wallet Connection */}
        <div className="flex flex-col items-center gap-3 mb-8">
          <WalletMultiButton className="!bg-gray-700 hover:!bg-gray-600 transition-all !rounded-lg !font-bold !text-base !px-6 !py-3" />
          {!connected && (
            <p className="text-gray-400 text-sm">
              Click above to connect your Phantom wallet
            </p>
          )}
        </div>

        {/* Game Content */}
        {connected && publicKey ? (
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 shadow-2xl">
            {gameState.status === MatchStatus.WAITING && (
              <WaitingRoom
                publicKey={publicKey.toString()}
                onGameStateChange={setGameState}
              />
            )}

            {gameState.status === MatchStatus.READY && (
              <GameArena gameState={gameState} onGameStateChange={setGameState} />
            )}

            {gameState.status === MatchStatus.FINISHED && (
              <GameResult gameState={gameState} onReset={() => setGameState({
                status: MatchStatus.WAITING,
                players: [],
                stake: 0,
              })} />
            )}
          </div>
        ) : (
          <div className="text-center text-white/70 bg-white/10 backdrop-blur-md rounded-2xl p-12 border border-white/20">
            <p className="text-xl">
              👆 Connect your Phantom wallet to start playing
            </p>
          </div>
        )}

        {/* Footer */}
        <div className="text-center mt-8 text-gray-400 text-sm">
          <p>Minimum stake: 1 SOL • 50/50 chance • Winner takes all</p>
          <p className="mt-2">Running on Solana Devnet</p>
        </div>
      </div>
    </div>
  );
}
