# 🪙 GanSOL-Flip

A decentralized coin flip betting game built with Next.js 14 and Solana blockchain integration using Phantom wallet.

## Features

- **Phantom Wallet Integration**: Secure authentication using Solana's Phantom wallet
- **Player Matching System**: Automatic matching of two players
- **SOL Staking**: Minimum 1 SOL stake per player
- **50/50 Coin Flip**: Fair random coin flip mechanism
- **Real-time Updates**: Live game state updates
- **Beautiful UI**: Modern gradient design with Tailwind CSS

## Tech Stack

- **Frontend**: Next.js 14 (App Router), React, TypeScript
- **Styling**: Tailwind CSS
- **Blockchain**: Solana Web3.js
- **Wallet**: Phantom Wallet Adapter
- **Network**: Solana Devnet (for testing)

## Prerequisites

- Node.js 18+ installed
- Phantom Wallet browser extension
- Some SOL in your Phantom wallet (on Devnet for testing)

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Get Devnet SOL

To test the application, you'll need SOL on Solana Devnet:

1. Switch your Phantom wallet to Devnet (Settings → Developer Settings → Change Network → Devnet)
2. Get free Devnet SOL from: https://faucet.solana.com/

## How to Play

1. **Connect Wallet**: Click the "Connect Wallet" button and approve the connection in Phantom
2. **Set Stake**: Enter your desired stake amount (minimum 1 SOL)
3. **Find Match**: Click "Find Match" to be paired with another player
4. **Get Ready**: Once matched, click "I'm Ready" and wait for your opponent
5. **Flip Coin**: When both players are ready, flip the coin!
6. **Win or Lose**: Winner takes the full pot (2x stake amount)

## Project Structure

```
coinflip/
├── src/
│   ├── app/
│   │   ├── layout.tsx        # Root layout with wallet provider
│   │   ├── page.tsx          # Home page
│   │   └── globals.css       # Global styles
│   ├── components/
│   │   ├── WalletProvider.tsx    # Solana wallet configuration
│   │   ├── GameBoard.tsx         # Main game board component
│   │   ├── WaitingRoom.tsx       # Stake entry and matchmaking
│   │   ├── GameArena.tsx         # Game play area
│   │   └── GameResult.tsx        # Results display
│   └── types/
│       └── game.ts           # TypeScript types/interfaces
├── package.json
├── next.config.ts
├── tailwind.config.ts
└── tsconfig.json
```

## Key Components

### WalletProvider
Configures Solana connection and Phantom wallet adapter for the entire application.

### GameBoard
Main component managing game state transitions between waiting, playing, and results.

### WaitingRoom
Handles stake input, balance checking, and matchmaking functionality.

### GameArena
Manages the game flow - player ready states and coin flip execution.

### GameResult
Displays game outcome with winner/loser information and play again option.

## Game States

1. **WAITING**: Initial state - setting stake and finding match
2. **READY**: Match found - players confirming readiness
3. **FLIPPING**: Coin flip in progress
4. **FINISHED**: Game complete - showing results

## Environment Variables

No environment variables required for basic operation. The app uses Solana Devnet by default.

To use mainnet (not recommended without proper testing):
- Update the network in `WalletProvider.tsx` from `Devnet` to `Mainnet`

## Development Notes

### Current Implementation

This is a **demo/prototype** version with simulated matchmaking. In production, you would need:

- Backend server for real matchmaking
- WebSocket/Socket.io for real-time player synchronization
- Smart contract on Solana for escrow and fair coin flip
- Database for game history and user stats

### Security Considerations

For production deployment:
- Implement proper randomness using Solana's VRF (Verifiable Random Function)
- Use escrow smart contract to hold stakes
- Add transaction signing and verification
- Implement rate limiting and anti-bot measures

## Building for Production

```bash
npm run build
npm start
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build production bundle
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Troubleshooting

### Wallet won't connect
- Ensure Phantom extension is installed and unlocked
- Check that you're on the correct network (Devnet)
- Try refreshing the page

### Insufficient balance error
- Get Devnet SOL from the faucet
- Check your balance in the app
- Ensure stake amount doesn't exceed your balance

### Build errors
- Delete `node_modules` and `.next` folders
- Run `npm install` again
- Ensure Node.js version is 18+

## Future Enhancements

- [ ] Real backend matchmaking server
- [ ] Solana smart contract for escrow
- [ ] On-chain verifiable randomness
- [ ] Game history and statistics
- [ ] Leaderboard system
- [ ] Multiple game modes
- [ ] Tournament support
- [ ] Mobile app version

## License

MIT

## Disclaimer

This is a demonstration project for educational purposes. Do not use real funds without proper security audits and implementation of production-grade smart contracts.
