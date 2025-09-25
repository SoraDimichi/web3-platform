# MetaLamp Web3 Platform

A comprehensive Web3 platform for cryptocurrency and NFT operations, built with React, TypeScript, and Vite.

![MetaLamp Web3 Platform](/public/tokens.png)

## Features

### 1. Send ERC-20 Tokens
- Send any ERC-20 token to other users
- Select from platform-supported tokens or add custom tokens
- Specify recipient address and amount

### 2. Trade ERC-20 Tokens
- Create offers to exchange ERC-20 tokens
- Specify which tokens to give and receive, including amounts
- Optionally target specific recipients
- View and manage your created offers
- Accept offers from other users
- Cancel your active offers

### 3. NFT Collection
- Participate in MetaLamp's NFT collection release through three phases:
  - **Airdrop**: Free minting for whitelisted users (2 NFTs per user)
  - **Private Presale**: Discounted purchase for whitelisted users (up to 3 NFTs per user)
  - **Public Sale**: Open purchase for all users (up to 10 NFTs per user)
- View your owned NFTs from the collection
- Admin panel for managing sale phases and whitelists

## Technologies

- **Frontend**: React 19, TypeScript, Vite
- **Styling**: Tailwind CSS, Radix UI components
- **Web3 Integration**:
  - Wagmi
  - Viem
  - Rainbow Kit
  - ThirdWeb
- **State Management**: TanStack Query
- **Routing**: TanStack Router
- **Form Handling**: React Hook Form, Zod
- **Other**:
  - MerkleTreeJS for whitelist verification
  - Biome for linting and formatting

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- Yarn (v4.9.1 or higher)
- A Web3 wallet (MetaMask, Rainbow, etc.)

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd metalamp
   ```

2. Install dependencies:
   ```bash
   yarn install
   ```

3. Create a `.env` file based on `.env.example`:
   ```bash
   cp .env.example .env
   ```

4. Update the `.env` file with your configuration values.

### Development

Start the development server:

```bash
yarn dev
```

The application will be available at `http://localhost:5173`.

### Build

Create a production build:

```bash
yarn build
```

Preview the production build:

```bash
yarn preview
```

## Features in Detail

### Send ERC-20 Tokens

The platform allows users to send any ERC-20 token to other users. Users can:
- Select from platform-supported tokens
- Add custom tokens by providing the token contract address
- Specify the recipient address and amount to send
- View their token balances

### Trade ERC-20 Tokens

Users can create and accept offers to exchange ERC-20 tokens:
- Create offers specifying which tokens to give and receive
- Set the amount for each token in the exchange
- Optionally target specific recipients
- View and manage created offers
- Accept offers from other users
- Cancel active offers

### NFT Collection

The platform features MetaLamp's NFT collection with three minting phases:

1. **Airdrop**:
   - Free minting for whitelisted users
   - Up to 2 NFTs per user
   - Only gas fees required

2. **Private Presale**:
   - Discounted purchase for whitelisted users
   - Up to 3 NFTs per user
   - Lower price than public sale

3. **Public Sale**:
   - Open to all users
   - Up to 10 NFTs per user
   - Standard price

The platform also includes an admin panel for managing:
- Sale phase status (Soon, Available, Finished)
- Whitelist management for Airdrop and Private Presale
- Price settings for Private Presale and Public Sale

## License

This project is licensed under the MIT License - see the LICENSE file for details.
