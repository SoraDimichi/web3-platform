import type { Abi } from "viem"

import {
  createUseReadContract,
  createUseWriteContract,
  createUseSimulateContract,
  createUseWatchContractEvent,
} from 'wagmi/codegen'

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// NFTContract
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

/**
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const nftContractAbi = [
  {
    type: 'constructor',
    inputs: [
      { name: 'priceManager', internalType: 'address', type: 'address' },
      { name: 'sellManager', internalType: 'address', type: 'address' },
      { name: 'whiteListManager', internalType: 'address', type: 'address' },
    ],
    stateMutability: 'nonpayable',
  },
  { type: 'error', inputs: [], name: 'AirDropNotAvailable' },
  { type: 'error', inputs: [], name: 'ApprovalCallerNotOwnerNorApproved' },
  { type: 'error', inputs: [], name: 'ApprovalQueryForNonexistentToken' },
  { type: 'error', inputs: [], name: 'ApproveToCaller' },
  { type: 'error', inputs: [], name: 'ArraysAreDifferentLength' },
  { type: 'error', inputs: [], name: 'BalanceQueryForZeroAddress' },
  { type: 'error', inputs: [], name: 'BeyondMaxSupply' },
  { type: 'error', inputs: [], name: 'CantMintMore' },
  { type: 'error', inputs: [], name: 'FailedToSendAssets' },
  { type: 'error', inputs: [], name: 'InvalidQueryRange' },
  { type: 'error', inputs: [], name: 'InvalidSignature' },
  { type: 'error', inputs: [], name: 'LowSentEther' },
  { type: 'error', inputs: [], name: 'MintERC2309QuantityExceedsLimit' },
  { type: 'error', inputs: [], name: 'MintToZeroAddress' },
  { type: 'error', inputs: [], name: 'MintZeroQuantity' },
  { type: 'error', inputs: [], name: 'OwnerQueryForNonexistentToken' },
  { type: 'error', inputs: [], name: 'OwnershipNotInitializedForExtraData' },
  { type: 'error', inputs: [], name: 'PublicSaleNotAvailable' },
  { type: 'error', inputs: [], name: 'TokenNotExist' },
  { type: 'error', inputs: [], name: 'TransferCallerNotOwnerNorApproved' },
  { type: 'error', inputs: [], name: 'TransferFromIncorrectOwner' },
  { type: 'error', inputs: [], name: 'TransferToNonERC721ReceiverImplementer' },
  { type: 'error', inputs: [], name: 'TransferToZeroAddress' },
  { type: 'error', inputs: [], name: 'URIQueryForNonexistentToken' },
  { type: 'error', inputs: [], name: 'WhiteListSaleNotAvailable' },
  { type: 'error', inputs: [], name: 'YouAlreadyMintedForTeam' },
  { type: 'error', inputs: [], name: 'YouAreNotWhiteList' },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: 'owner',
        internalType: 'address',
        type: 'address',
        indexed: true,
      },
      {
        name: 'approved',
        internalType: 'address',
        type: 'address',
        indexed: true,
      },
      {
        name: 'tokenId',
        internalType: 'uint256',
        type: 'uint256',
        indexed: true,
      },
    ],
    name: 'Approval',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: 'owner',
        internalType: 'address',
        type: 'address',
        indexed: true,
      },
      {
        name: 'operator',
        internalType: 'address',
        type: 'address',
        indexed: true,
      },
      { name: 'approved', internalType: 'bool', type: 'bool', indexed: false },
    ],
    name: 'ApprovalForAll',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: '_claimer',
        internalType: 'address',
        type: 'address',
        indexed: true,
      },
      {
        name: 'quantity',
        internalType: 'uint256',
        type: 'uint256',
        indexed: true,
      },
    ],
    name: 'ClaimAirdrop',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: 'fromTokenId',
        internalType: 'uint256',
        type: 'uint256',
        indexed: true,
      },
      {
        name: 'toTokenId',
        internalType: 'uint256',
        type: 'uint256',
        indexed: false,
      },
      { name: 'from', internalType: 'address', type: 'address', indexed: true },
      { name: 'to', internalType: 'address', type: 'address', indexed: true },
    ],
    name: 'ConsecutiveTransfer',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: '_claimer',
        internalType: 'address',
        type: 'address',
        indexed: true,
      },
      {
        name: 'quantity',
        internalType: 'uint256',
        type: 'uint256',
        indexed: true,
      },
    ],
    name: 'Mint',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      { name: 'role', internalType: 'bytes32', type: 'bytes32', indexed: true },
      {
        name: 'previousAdminRole',
        internalType: 'bytes32',
        type: 'bytes32',
        indexed: true,
      },
      {
        name: 'newAdminRole',
        internalType: 'bytes32',
        type: 'bytes32',
        indexed: true,
      },
    ],
    name: 'RoleAdminChanged',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      { name: 'role', internalType: 'bytes32', type: 'bytes32', indexed: true },
      {
        name: 'account',
        internalType: 'address',
        type: 'address',
        indexed: true,
      },
      {
        name: 'sender',
        internalType: 'address',
        type: 'address',
        indexed: true,
      },
    ],
    name: 'RoleGranted',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      { name: 'role', internalType: 'bytes32', type: 'bytes32', indexed: true },
      {
        name: 'account',
        internalType: 'address',
        type: 'address',
        indexed: true,
      },
      {
        name: 'sender',
        internalType: 'address',
        type: 'address',
        indexed: true,
      },
    ],
    name: 'RoleRevoked',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: '_token',
        internalType: 'address',
        type: 'address',
        indexed: true,
      },
      {
        name: '_sender',
        internalType: 'address',
        type: 'address',
        indexed: true,
      },
      {
        name: '_tokenIds',
        internalType: 'uint256[]',
        type: 'uint256[]',
        indexed: true,
      },
    ],
    name: 'SentNFT',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: '_status',
        internalType: 'enum BimkonEyes.SalePhase',
        type: 'uint8',
        indexed: true,
      },
    ],
    name: 'SetAirDropState',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: 'merkleProofs',
        internalType: 'string',
        type: 'string',
        indexed: true,
      },
    ],
    name: 'SetMerkleProofs',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: '_merkleRoot',
        internalType: 'bytes32',
        type: 'bytes32',
        indexed: true,
      },
    ],
    name: 'SetMerkleRootAirDrop',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: '_merkleRoot',
        internalType: 'bytes32',
        type: 'bytes32',
        indexed: true,
      },
    ],
    name: 'SetMerkleRootWhiteList',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: '_placeholderTokenUri',
        internalType: 'string',
        type: 'string',
        indexed: true,
      },
    ],
    name: 'SetPlaceHolderUri',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: '_price',
        internalType: 'uint256',
        type: 'uint256',
        indexed: true,
      },
    ],
    name: 'SetPublicSalePrice',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: '_status',
        internalType: 'enum BimkonEyes.SalePhase',
        type: 'uint8',
        indexed: true,
      },
    ],
    name: 'SetPublicSaleState',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: '_baseTokenUri',
        internalType: 'string',
        type: 'string',
        indexed: true,
      },
    ],
    name: 'SetTokenUri',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: '_price',
        internalType: 'uint256',
        type: 'uint256',
        indexed: true,
      },
    ],
    name: 'SetWhiteListSalePrice',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: '_status',
        internalType: 'enum BimkonEyes.SalePhase',
        type: 'uint8',
        indexed: true,
      },
    ],
    name: 'SetWhiteListSaleState',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      { name: '_state', internalType: 'bool', type: 'bool', indexed: true },
    ],
    name: 'ToggleReveal',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      { name: 'from', internalType: 'address', type: 'address', indexed: true },
      { name: 'to', internalType: 'address', type: 'address', indexed: true },
      {
        name: 'tokenId',
        internalType: 'uint256',
        type: 'uint256',
        indexed: true,
      },
    ],
    name: 'Transfer',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: '_claimer',
        internalType: 'address',
        type: 'address',
        indexed: true,
      },
      {
        name: 'quantity',
        internalType: 'uint256',
        type: 'uint256',
        indexed: true,
      },
    ],
    name: 'WhiteListMint',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      { name: '_to', internalType: 'address', type: 'address', indexed: true },
      {
        name: '_value',
        internalType: 'uint256',
        type: 'uint256',
        indexed: true,
      },
    ],
    name: 'Withdraw',
  },
  {
    type: 'function',
    inputs: [],
    name: 'CAT',
    outputs: [{ name: '', internalType: 'bytes32', type: 'bytes32' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'DEFAULT_ADMIN_ROLE',
    outputs: [{ name: '', internalType: 'bytes32', type: 'bytes32' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'MAX_AIRDROP_MINT',
    outputs: [{ name: '', internalType: 'uint256', type: 'uint256' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'MAX_PUBLIC_MINT',
    outputs: [{ name: '', internalType: 'uint256', type: 'uint256' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'MAX_SUPPLY',
    outputs: [{ name: '', internalType: 'uint256', type: 'uint256' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'MAX_WHITELIST_MINT',
    outputs: [{ name: '', internalType: 'uint256', type: 'uint256' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'PRICE_MANAGER_ROLE',
    outputs: [{ name: '', internalType: 'bytes32', type: 'bytes32' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'SELL_PHASE_MANAGER_ROLE',
    outputs: [{ name: '', internalType: 'bytes32', type: 'bytes32' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'TEAM_MINT_AMOUNT',
    outputs: [{ name: '', internalType: 'uint256', type: 'uint256' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'WHITE_LIST_MANAGER_ROLE',
    outputs: [{ name: '', internalType: 'bytes32', type: 'bytes32' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'airDrop',
    outputs: [
      { name: '', internalType: 'enum BimkonEyes.SalePhase', type: 'uint8' },
    ],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [{ name: '_account', internalType: 'address', type: 'address' }],
    name: 'allowedToClaimDropAmount',
    outputs: [{ name: '', internalType: 'uint256', type: 'uint256' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [{ name: '_account', internalType: 'address', type: 'address' }],
    name: 'allowedToPublicMintAmount',
    outputs: [{ name: '', internalType: 'uint256', type: 'uint256' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [{ name: '_account', internalType: 'address', type: 'address' }],
    name: 'allowedToWhiteListMintAmount',
    outputs: [{ name: '', internalType: 'uint256', type: 'uint256' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [
      { name: 'to', internalType: 'address', type: 'address' },
      { name: 'tokenId', internalType: 'uint256', type: 'uint256' },
    ],
    name: 'approve',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [{ name: 'owner', internalType: 'address', type: 'address' }],
    name: 'balanceOf',
    outputs: [{ name: '', internalType: 'uint256', type: 'uint256' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [
      { name: '_merkleProof', internalType: 'bytes32[]', type: 'bytes32[]' },
      { name: '_account', internalType: 'address', type: 'address' },
    ],
    name: 'canClaimAirDrop',
    outputs: [{ name: '', internalType: 'bool', type: 'bool' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [
      { name: '_merkleProof', internalType: 'bytes32[]', type: 'bytes32[]' },
      { name: '_quantity', internalType: 'uint256', type: 'uint256' },
    ],
    name: 'claimAirdrop',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [{ name: 'tokenId', internalType: 'uint256', type: 'uint256' }],
    name: 'explicitOwnershipOf',
    outputs: [
      {
        name: '',
        internalType: 'struct IERC721A.TokenOwnership',
        type: 'tuple',
        components: [
          { name: 'addr', internalType: 'address', type: 'address' },
          { name: 'startTimestamp', internalType: 'uint64', type: 'uint64' },
          { name: 'burned', internalType: 'bool', type: 'bool' },
          { name: 'extraData', internalType: 'uint24', type: 'uint24' },
        ],
      },
    ],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [
      { name: 'tokenIds', internalType: 'uint256[]', type: 'uint256[]' },
    ],
    name: 'explicitOwnershipsOf',
    outputs: [
      {
        name: '',
        internalType: 'struct IERC721A.TokenOwnership[]',
        type: 'tuple[]',
        components: [
          { name: 'addr', internalType: 'address', type: 'address' },
          { name: 'startTimestamp', internalType: 'uint64', type: 'uint64' },
          { name: 'burned', internalType: 'bool', type: 'bool' },
          { name: 'extraData', internalType: 'uint24', type: 'uint24' },
        ],
      },
    ],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [{ name: 'tokenId', internalType: 'uint256', type: 'uint256' }],
    name: 'getApproved',
    outputs: [{ name: '', internalType: 'address', type: 'address' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'getMerkleProofs',
    outputs: [{ name: '', internalType: 'string', type: 'string' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'getMerkleRootAirDrop',
    outputs: [{ name: '', internalType: 'bytes32', type: 'bytes32' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'getMerkleRootWhiteList',
    outputs: [{ name: '', internalType: 'bytes32', type: 'bytes32' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [{ name: 'role', internalType: 'bytes32', type: 'bytes32' }],
    name: 'getRoleAdmin',
    outputs: [{ name: '', internalType: 'bytes32', type: 'bytes32' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [
      { name: 'role', internalType: 'bytes32', type: 'bytes32' },
      { name: 'account', internalType: 'address', type: 'address' },
    ],
    name: 'grantRole',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [
      { name: 'role', internalType: 'bytes32', type: 'bytes32' },
      { name: 'account', internalType: 'address', type: 'address' },
    ],
    name: 'hasRole',
    outputs: [{ name: '', internalType: 'bool', type: 'bool' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [
      { name: 'owner', internalType: 'address', type: 'address' },
      { name: 'operator', internalType: 'address', type: 'address' },
    ],
    name: 'isApprovedForAll',
    outputs: [{ name: '', internalType: 'bool', type: 'bool' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'isRevealed',
    outputs: [{ name: '', internalType: 'bool', type: 'bool' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [
      { name: '_signature', internalType: 'bytes', type: 'bytes' },
      { name: '_sender', internalType: 'address', type: 'address' },
    ],
    name: 'isValidSignature',
    outputs: [{ name: '', internalType: 'bool', type: 'bool' }],
    stateMutability: 'pure',
  },
  {
    type: 'function',
    inputs: [
      { name: '_merkleProof', internalType: 'bytes32[]', type: 'bytes32[]' },
      { name: '_account', internalType: 'address', type: 'address' },
    ],
    name: 'isWhiteListed',
    outputs: [{ name: '', internalType: 'bool', type: 'bool' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [
      { name: '_quantity', internalType: 'uint256', type: 'uint256' },
      { name: '_signature', internalType: 'bytes', type: 'bytes' },
    ],
    name: 'mint',
    outputs: [],
    stateMutability: 'payable',
  },
  {
    type: 'function',
    inputs: [
      { name: '_token', internalType: 'contract IERC721A', type: 'address' },
      { name: '_to', internalType: 'address[]', type: 'address[]' },
      { name: '_id', internalType: 'uint256[]', type: 'uint256[]' },
    ],
    name: 'multiSendERC721',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [],
    name: 'name',
    outputs: [{ name: '', internalType: 'string', type: 'string' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [{ name: 'tokenId', internalType: 'uint256', type: 'uint256' }],
    name: 'ownerOf',
    outputs: [{ name: '', internalType: 'address', type: 'address' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'placeholderTokenUri',
    outputs: [{ name: '', internalType: 'string', type: 'string' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'publicSale',
    outputs: [
      { name: '', internalType: 'enum BimkonEyes.SalePhase', type: 'uint8' },
    ],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'publicSalePrice',
    outputs: [{ name: '', internalType: 'uint256', type: 'uint256' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [
      { name: 'role', internalType: 'bytes32', type: 'bytes32' },
      { name: 'account', internalType: 'address', type: 'address' },
    ],
    name: 'renounceRole',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [
      { name: 'role', internalType: 'bytes32', type: 'bytes32' },
      { name: 'account', internalType: 'address', type: 'address' },
    ],
    name: 'revokeRole',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [
      { name: 'from', internalType: 'address', type: 'address' },
      { name: 'to', internalType: 'address', type: 'address' },
      { name: 'tokenId', internalType: 'uint256', type: 'uint256' },
    ],
    name: 'safeTransferFrom',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [
      { name: 'from', internalType: 'address', type: 'address' },
      { name: 'to', internalType: 'address', type: 'address' },
      { name: 'tokenId', internalType: 'uint256', type: 'uint256' },
      { name: '_data', internalType: 'bytes', type: 'bytes' },
    ],
    name: 'safeTransferFrom',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [
      { name: 'operator', internalType: 'address', type: 'address' },
      { name: 'approved', internalType: 'bool', type: 'bool' },
    ],
    name: 'setApprovalForAll',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [{ name: 'merkleProofs_', internalType: 'string', type: 'string' }],
    name: 'setMerkleProofs',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [{ name: 'merkleRoot_', internalType: 'bytes32', type: 'bytes32' }],
    name: 'setMerkleRootAirDrop',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [{ name: 'merkleRoot_', internalType: 'bytes32', type: 'bytes32' }],
    name: 'setMerkleRootWhiteList',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [
      { name: '_placeholderTokenUri', internalType: 'string', type: 'string' },
    ],
    name: 'setPlaceHolderUri',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [{ name: '_price', internalType: 'uint256', type: 'uint256' }],
    name: 'setPublicSalePrice',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [{ name: 'baseTokenUri_', internalType: 'string', type: 'string' }],
    name: 'setTokenUri',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [{ name: '_price', internalType: 'uint256', type: 'uint256' }],
    name: 'setWhiteListSalePrice',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [{ name: 'interfaceId', internalType: 'bytes4', type: 'bytes4' }],
    name: 'supportsInterface',
    outputs: [{ name: '', internalType: 'bool', type: 'bool' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'symbol',
    outputs: [{ name: '', internalType: 'string', type: 'string' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'teamMint',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [],
    name: 'teamMinted',
    outputs: [{ name: '', internalType: 'bool', type: 'bool' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [
      {
        name: '_status',
        internalType: 'enum BimkonEyes.SalePhase',
        type: 'uint8',
      },
    ],
    name: 'toggleAirDrop',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [
      {
        name: '_status',
        internalType: 'enum BimkonEyes.SalePhase',
        type: 'uint8',
      },
    ],
    name: 'togglePublicSale',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [],
    name: 'toggleReveal',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [
      {
        name: '_status',
        internalType: 'enum BimkonEyes.SalePhase',
        type: 'uint8',
      },
    ],
    name: 'toggleWhiteListSale',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [{ name: '_tokenId', internalType: 'uint256', type: 'uint256' }],
    name: 'tokenURI',
    outputs: [{ name: '', internalType: 'string', type: 'string' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [{ name: 'owner', internalType: 'address', type: 'address' }],
    name: 'tokensOfOwner',
    outputs: [{ name: '', internalType: 'uint256[]', type: 'uint256[]' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [
      { name: 'owner', internalType: 'address', type: 'address' },
      { name: 'start', internalType: 'uint256', type: 'uint256' },
      { name: 'stop', internalType: 'uint256', type: 'uint256' },
    ],
    name: 'tokensOfOwnerIn',
    outputs: [{ name: '', internalType: 'uint256[]', type: 'uint256[]' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [{ name: '', internalType: 'address', type: 'address' }],
    name: 'totalAirdropMint',
    outputs: [{ name: '', internalType: 'uint256', type: 'uint256' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [{ name: '', internalType: 'address', type: 'address' }],
    name: 'totalPublicMint',
    outputs: [{ name: '', internalType: 'uint256', type: 'uint256' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'totalSupply',
    outputs: [{ name: '', internalType: 'uint256', type: 'uint256' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [{ name: '', internalType: 'address', type: 'address' }],
    name: 'totalWhitelistMint',
    outputs: [{ name: '', internalType: 'uint256', type: 'uint256' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [
      { name: 'from', internalType: 'address', type: 'address' },
      { name: 'to', internalType: 'address', type: 'address' },
      { name: 'tokenId', internalType: 'uint256', type: 'uint256' },
    ],
    name: 'transferFrom',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    inputs: [],
    name: 'whiteListSale',
    outputs: [
      { name: '', internalType: 'enum BimkonEyes.SalePhase', type: 'uint8' },
    ],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [],
    name: 'whiteListSalePrice',
    outputs: [{ name: '', internalType: 'uint256', type: 'uint256' }],
    stateMutability: 'view',
  },
  {
    type: 'function',
    inputs: [
      { name: '_merkleProof', internalType: 'bytes32[]', type: 'bytes32[]' },
      { name: '_quantity', internalType: 'uint256', type: 'uint256' },
    ],
    name: 'whitelistMint',
    outputs: [],
    stateMutability: 'payable',
  },
  {
    type: 'function',
    inputs: [
      { name: '_to', internalType: 'address', type: 'address' },
      { name: '_value', internalType: 'uint256', type: 'uint256' },
    ],
    name: 'withdraw',
    outputs: [],
    stateMutability: 'nonpayable',
  },
] as const satisfies Abi

/**
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const nftContractAddress = {
  421614: '0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25',
} as const

/**
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const nftContractConfig = {
  address: nftContractAddress,
  abi: nftContractAbi,
} as const

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// TradeContract
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

/**
 * - [__View Contract on Polygon Amoy Polygon Scan__](https://amoy.polygonscan.com/address/0x89CA69458f187085C10B87D94A8C60a6461F0068)
 * - [__View Contract on Sepolia Etherscan__](https://sepolia.etherscan.io/address/0x48aAc2068D5BA2424d8244A5C4577f13b49D6abC)
 */
export const tradeContractAbi = [
  {
    payable: false,
    type: 'constructor',
    inputs: [
      { name: '_feeBasisPoints', internalType: 'uint256', type: 'uint256' },
    ],
    stateMutability: 'nonpayable',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: 'tradeOffer',
        internalType: 'struct TrustlessOTC.TradeOffer',
        type: 'tuple',
        components: [
          { name: 'tokenFrom', internalType: 'address', type: 'address' },
          { name: 'tokenTo', internalType: 'address', type: 'address' },
          { name: 'amountFrom', internalType: 'uint256', type: 'uint256' },
          { name: 'amountTo', internalType: 'uint256', type: 'uint256' },
          { name: 'creator', internalType: 'address payable', type: 'address' },
          { name: 'optionalTaker', internalType: 'address', type: 'address' },
          { name: 'active', internalType: 'bool', type: 'bool' },
          { name: 'completed', internalType: 'bool', type: 'bool' },
          { name: 'tradeID', internalType: 'uint256', type: 'uint256' },
        ],
        indexed: true,
      },
    ],
    name: 'OfferCancelled',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: 'tradeOffer',
        internalType: 'struct TrustlessOTC.TradeOffer',
        type: 'tuple',
        components: [
          { name: 'tokenFrom', internalType: 'address', type: 'address' },
          { name: 'tokenTo', internalType: 'address', type: 'address' },
          { name: 'amountFrom', internalType: 'uint256', type: 'uint256' },
          { name: 'amountTo', internalType: 'uint256', type: 'uint256' },
          { name: 'creator', internalType: 'address payable', type: 'address' },
          { name: 'optionalTaker', internalType: 'address', type: 'address' },
          { name: 'active', internalType: 'bool', type: 'bool' },
          { name: 'completed', internalType: 'bool', type: 'bool' },
          { name: 'tradeID', internalType: 'uint256', type: 'uint256' },
        ],
        indexed: true,
      },
    ],
    name: 'OfferCreated',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: 'tradeOffer',
        internalType: 'struct TrustlessOTC.TradeOffer',
        type: 'tuple',
        components: [
          { name: 'tokenFrom', internalType: 'address', type: 'address' },
          { name: 'tokenTo', internalType: 'address', type: 'address' },
          { name: 'amountFrom', internalType: 'uint256', type: 'uint256' },
          { name: 'amountTo', internalType: 'uint256', type: 'uint256' },
          { name: 'creator', internalType: 'address payable', type: 'address' },
          { name: 'optionalTaker', internalType: 'address', type: 'address' },
          { name: 'active', internalType: 'bool', type: 'bool' },
          { name: 'completed', internalType: 'bool', type: 'bool' },
          { name: 'tradeID', internalType: 'uint256', type: 'uint256' },
        ],
        indexed: true,
      },
    ],
    name: 'OfferTaken',
  },
  {
    type: 'event',
    anonymous: false,
    inputs: [
      {
        name: 'previousOwner',
        internalType: 'address',
        type: 'address',
        indexed: true,
      },
      {
        name: 'newOwner',
        internalType: 'address',
        type: 'address',
        indexed: true,
      },
    ],
    name: 'OwnershipTransferred',
  },
  {
    constant: true,
    payable: false,
    type: 'function',
    inputs: [{ name: '', internalType: 'address', type: 'address' }],
    name: 'balanceTracker',
    outputs: [{ name: '', internalType: 'uint256', type: 'uint256' }],
    stateMutability: 'view',
  },
  {
    constant: false,
    payable: false,
    type: 'function',
    inputs: [{ name: 'tradeID', internalType: 'uint256', type: 'uint256' }],
    name: 'cancelTrade',
    outputs: [{ name: '', internalType: 'bool', type: 'bool' }],
    stateMutability: 'nonpayable',
  },
  {
    constant: false,
    payable: false,
    type: 'function',
    inputs: [
      { name: '_token', internalType: 'contract IERC20', type: 'address' },
    ],
    name: 'claimFees',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    constant: true,
    payable: false,
    type: 'function',
    inputs: [],
    name: 'feeBasisPoints',
    outputs: [{ name: '', internalType: 'uint256', type: 'uint256' }],
    stateMutability: 'view',
  },
  {
    constant: true,
    payable: false,
    type: 'function',
    inputs: [{ name: '', internalType: 'address', type: 'address' }],
    name: 'feeTracker',
    outputs: [{ name: '', internalType: 'uint256', type: 'uint256' }],
    stateMutability: 'view',
  },
  {
    constant: true,
    payable: false,
    type: 'function',
    inputs: [{ name: 'tradeID', internalType: 'uint256', type: 'uint256' }],
    name: 'getOfferDetails',
    outputs: [
      { name: '_tokenFrom', internalType: 'address', type: 'address' },
      { name: '_tokenTo', internalType: 'address', type: 'address' },
      { name: '_amountFrom', internalType: 'uint256', type: 'uint256' },
      { name: '_amountTo', internalType: 'uint256', type: 'uint256' },
      { name: '_creator', internalType: 'address', type: 'address' },
      { name: '_fee', internalType: 'uint256', type: 'uint256' },
      { name: '_optionalTaker', internalType: 'address', type: 'address' },
      { name: '_active', internalType: 'bool', type: 'bool' },
      { name: '_completed', internalType: 'bool', type: 'bool' },
    ],
    stateMutability: 'view',
  },
  {
    constant: true,
    payable: false,
    type: 'function',
    inputs: [{ name: 'user', internalType: 'address', type: 'address' }],
    name: 'getOptionalTakerTrades',
    outputs: [
      {
        name: '',
        internalType: 'struct TrustlessOTC.TradeOffer[]',
        type: 'tuple[]',
        components: [
          { name: 'tokenFrom', internalType: 'address', type: 'address' },
          { name: 'tokenTo', internalType: 'address', type: 'address' },
          { name: 'amountFrom', internalType: 'uint256', type: 'uint256' },
          { name: 'amountTo', internalType: 'uint256', type: 'uint256' },
          { name: 'creator', internalType: 'address payable', type: 'address' },
          { name: 'optionalTaker', internalType: 'address', type: 'address' },
          { name: 'active', internalType: 'bool', type: 'bool' },
          { name: 'completed', internalType: 'bool', type: 'bool' },
          { name: 'tradeID', internalType: 'uint256', type: 'uint256' },
        ],
      },
    ],
    stateMutability: 'view',
  },
  {
    constant: true,
    payable: false,
    type: 'function',
    inputs: [{ name: 'user', internalType: 'address', type: 'address' }],
    name: 'getUserTrades',
    outputs: [
      {
        name: '',
        internalType: 'struct TrustlessOTC.TradeOffer[]',
        type: 'tuple[]',
        components: [
          { name: 'tokenFrom', internalType: 'address', type: 'address' },
          { name: 'tokenTo', internalType: 'address', type: 'address' },
          { name: 'amountFrom', internalType: 'uint256', type: 'uint256' },
          { name: 'amountTo', internalType: 'uint256', type: 'uint256' },
          { name: 'creator', internalType: 'address payable', type: 'address' },
          { name: 'optionalTaker', internalType: 'address', type: 'address' },
          { name: 'active', internalType: 'bool', type: 'bool' },
          { name: 'completed', internalType: 'bool', type: 'bool' },
          { name: 'tradeID', internalType: 'uint256', type: 'uint256' },
        ],
      },
    ],
    stateMutability: 'view',
  },
  {
    constant: false,
    payable: true,
    type: 'function',
    inputs: [
      { name: '_tokenFrom', internalType: 'address', type: 'address' },
      { name: '_tokenTo', internalType: 'address', type: 'address' },
      { name: '_amountFrom', internalType: 'uint256', type: 'uint256' },
      { name: '_amountTo', internalType: 'uint256', type: 'uint256' },
      { name: '_optionalTaker', internalType: 'address', type: 'address' },
    ],
    name: 'initiateTrade',
    outputs: [{ name: 'newTradeID', internalType: 'uint256', type: 'uint256' }],
    stateMutability: 'payable',
  },
  {
    constant: true,
    payable: false,
    type: 'function',
    inputs: [],
    name: 'isOwner',
    outputs: [{ name: '', internalType: 'bool', type: 'bool' }],
    stateMutability: 'view',
  },
  {
    constant: true,
    payable: false,
    type: 'function',
    inputs: [{ name: '', internalType: 'uint256', type: 'uint256' }],
    name: 'offers',
    outputs: [
      { name: 'tokenFrom', internalType: 'address', type: 'address' },
      { name: 'tokenTo', internalType: 'address', type: 'address' },
      { name: 'amountFrom', internalType: 'uint256', type: 'uint256' },
      { name: 'amountTo', internalType: 'uint256', type: 'uint256' },
      { name: 'creator', internalType: 'address payable', type: 'address' },
      { name: 'optionalTaker', internalType: 'address', type: 'address' },
      { name: 'active', internalType: 'bool', type: 'bool' },
      { name: 'completed', internalType: 'bool', type: 'bool' },
      { name: 'tradeID', internalType: 'uint256', type: 'uint256' },
    ],
    stateMutability: 'view',
  },
  {
    constant: true,
    payable: false,
    type: 'function',
    inputs: [
      { name: '', internalType: 'address', type: 'address' },
      { name: '', internalType: 'uint256', type: 'uint256' },
    ],
    name: 'optionalTradeTracker',
    outputs: [
      { name: 'tokenFrom', internalType: 'address', type: 'address' },
      { name: 'tokenTo', internalType: 'address', type: 'address' },
      { name: 'amountFrom', internalType: 'uint256', type: 'uint256' },
      { name: 'amountTo', internalType: 'uint256', type: 'uint256' },
      { name: 'creator', internalType: 'address payable', type: 'address' },
      { name: 'optionalTaker', internalType: 'address', type: 'address' },
      { name: 'active', internalType: 'bool', type: 'bool' },
      { name: 'completed', internalType: 'bool', type: 'bool' },
      { name: 'tradeID', internalType: 'uint256', type: 'uint256' },
    ],
    stateMutability: 'view',
  },
  {
    constant: true,
    payable: false,
    type: 'function',
    inputs: [],
    name: 'owner',
    outputs: [{ name: '', internalType: 'address', type: 'address' }],
    stateMutability: 'view',
  },
  {
    constant: false,
    payable: false,
    type: 'function',
    inputs: [
      { name: '_token', internalType: 'contract IERC20', type: 'address' },
    ],
    name: 'reclaimToken',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    constant: false,
    payable: false,
    type: 'function',
    inputs: [],
    name: 'renounceOwnership',
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    constant: false,
    payable: true,
    type: 'function',
    inputs: [{ name: 'tradeID', internalType: 'uint256', type: 'uint256' }],
    name: 'take',
    outputs: [{ name: '', internalType: 'bool', type: 'bool' }],
    stateMutability: 'payable',
  },
  {
    constant: true,
    payable: false,
    type: 'function',
    inputs: [
      { name: '', internalType: 'address', type: 'address' },
      { name: '', internalType: 'uint256', type: 'uint256' },
    ],
    name: 'tradeTracker',
    outputs: [
      { name: 'tokenFrom', internalType: 'address', type: 'address' },
      { name: 'tokenTo', internalType: 'address', type: 'address' },
      { name: 'amountFrom', internalType: 'uint256', type: 'uint256' },
      { name: 'amountTo', internalType: 'uint256', type: 'uint256' },
      { name: 'creator', internalType: 'address payable', type: 'address' },
      { name: 'optionalTaker', internalType: 'address', type: 'address' },
      { name: 'active', internalType: 'bool', type: 'bool' },
      { name: 'completed', internalType: 'bool', type: 'bool' },
      { name: 'tradeID', internalType: 'uint256', type: 'uint256' },
    ],
    stateMutability: 'view',
  },
  {
    constant: false,
    payable: false,
    type: 'function',
    inputs: [{ name: 'newOwner', internalType: 'address', type: 'address' }],
    name: 'transferOwnership',
    outputs: [],
    stateMutability: 'nonpayable',
  },
] as const

/**
 * - [__View Contract on Polygon Amoy Polygon Scan__](https://amoy.polygonscan.com/address/0x89CA69458f187085C10B87D94A8C60a6461F0068)
 * - [__View Contract on Sepolia Etherscan__](https://sepolia.etherscan.io/address/0x48aAc2068D5BA2424d8244A5C4577f13b49D6abC)
 */
export const tradeContractAddress = {
  80002: '0x89CA69458f187085C10B87D94A8C60a6461F0068',
  11155111: '0x48aAc2068D5BA2424d8244A5C4577f13b49D6abC',
} as const

/**
 * - [__View Contract on Polygon Amoy Polygon Scan__](https://amoy.polygonscan.com/address/0x89CA69458f187085C10B87D94A8C60a6461F0068)
 * - [__View Contract on Sepolia Etherscan__](https://sepolia.etherscan.io/address/0x48aAc2068D5BA2424d8244A5C4577f13b49D6abC)
 */
export const tradeContractConfig = {
  address: tradeContractAddress,
  abi: tradeContractAbi,
} as const

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// React
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link nftContractAbi}__
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useReadNftContract = /*#__PURE__*/ createUseReadContract({
  abi: nftContractAbi,
  address: nftContractAddress,
})

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"CAT"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useReadNftContractCat = /*#__PURE__*/ createUseReadContract({
  abi: nftContractAbi,
  address: nftContractAddress,
  functionName: 'CAT',
})

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"DEFAULT_ADMIN_ROLE"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useReadNftContractDefaultAdminRole =
  /*#__PURE__*/ createUseReadContract({
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'DEFAULT_ADMIN_ROLE',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"MAX_AIRDROP_MINT"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useReadNftContractMaxAirdropMint =
  /*#__PURE__*/ createUseReadContract({
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'MAX_AIRDROP_MINT',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"MAX_PUBLIC_MINT"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useReadNftContractMaxPublicMint =
  /*#__PURE__*/ createUseReadContract({
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'MAX_PUBLIC_MINT',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"MAX_SUPPLY"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useReadNftContractMaxSupply = /*#__PURE__*/ createUseReadContract({
  abi: nftContractAbi,
  address: nftContractAddress,
  functionName: 'MAX_SUPPLY',
})

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"MAX_WHITELIST_MINT"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useReadNftContractMaxWhitelistMint =
  /*#__PURE__*/ createUseReadContract({
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'MAX_WHITELIST_MINT',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"PRICE_MANAGER_ROLE"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useReadNftContractPriceManagerRole =
  /*#__PURE__*/ createUseReadContract({
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'PRICE_MANAGER_ROLE',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"SELL_PHASE_MANAGER_ROLE"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useReadNftContractSellPhaseManagerRole =
  /*#__PURE__*/ createUseReadContract({
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'SELL_PHASE_MANAGER_ROLE',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"TEAM_MINT_AMOUNT"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useReadNftContractTeamMintAmount =
  /*#__PURE__*/ createUseReadContract({
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'TEAM_MINT_AMOUNT',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"WHITE_LIST_MANAGER_ROLE"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useReadNftContractWhiteListManagerRole =
  /*#__PURE__*/ createUseReadContract({
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'WHITE_LIST_MANAGER_ROLE',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"airDrop"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useReadNftContractAirDrop = /*#__PURE__*/ createUseReadContract({
  abi: nftContractAbi,
  address: nftContractAddress,
  functionName: 'airDrop',
})

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"allowedToClaimDropAmount"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useReadNftContractAllowedToClaimDropAmount =
  /*#__PURE__*/ createUseReadContract({
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'allowedToClaimDropAmount',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"allowedToPublicMintAmount"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useReadNftContractAllowedToPublicMintAmount =
  /*#__PURE__*/ createUseReadContract({
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'allowedToPublicMintAmount',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"allowedToWhiteListMintAmount"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useReadNftContractAllowedToWhiteListMintAmount =
  /*#__PURE__*/ createUseReadContract({
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'allowedToWhiteListMintAmount',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"balanceOf"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useReadNftContractBalanceOf = /*#__PURE__*/ createUseReadContract({
  abi: nftContractAbi,
  address: nftContractAddress,
  functionName: 'balanceOf',
})

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"canClaimAirDrop"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useReadNftContractCanClaimAirDrop =
  /*#__PURE__*/ createUseReadContract({
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'canClaimAirDrop',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"explicitOwnershipOf"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useReadNftContractExplicitOwnershipOf =
  /*#__PURE__*/ createUseReadContract({
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'explicitOwnershipOf',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"explicitOwnershipsOf"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useReadNftContractExplicitOwnershipsOf =
  /*#__PURE__*/ createUseReadContract({
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'explicitOwnershipsOf',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"getApproved"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useReadNftContractGetApproved =
  /*#__PURE__*/ createUseReadContract({
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'getApproved',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"getMerkleProofs"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useReadNftContractGetMerkleProofs =
  /*#__PURE__*/ createUseReadContract({
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'getMerkleProofs',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"getMerkleRootAirDrop"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useReadNftContractGetMerkleRootAirDrop =
  /*#__PURE__*/ createUseReadContract({
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'getMerkleRootAirDrop',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"getMerkleRootWhiteList"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useReadNftContractGetMerkleRootWhiteList =
  /*#__PURE__*/ createUseReadContract({
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'getMerkleRootWhiteList',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"getRoleAdmin"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useReadNftContractGetRoleAdmin =
  /*#__PURE__*/ createUseReadContract({
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'getRoleAdmin',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"hasRole"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useReadNftContractHasRole = /*#__PURE__*/ createUseReadContract({
  abi: nftContractAbi,
  address: nftContractAddress,
  functionName: 'hasRole',
})

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"isApprovedForAll"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useReadNftContractIsApprovedForAll =
  /*#__PURE__*/ createUseReadContract({
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'isApprovedForAll',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"isRevealed"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useReadNftContractIsRevealed = /*#__PURE__*/ createUseReadContract(
  {
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'isRevealed',
  },
)

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"isValidSignature"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useReadNftContractIsValidSignature =
  /*#__PURE__*/ createUseReadContract({
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'isValidSignature',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"isWhiteListed"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useReadNftContractIsWhiteListed =
  /*#__PURE__*/ createUseReadContract({
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'isWhiteListed',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"name"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useReadNftContractName = /*#__PURE__*/ createUseReadContract({
  abi: nftContractAbi,
  address: nftContractAddress,
  functionName: 'name',
})

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"ownerOf"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useReadNftContractOwnerOf = /*#__PURE__*/ createUseReadContract({
  abi: nftContractAbi,
  address: nftContractAddress,
  functionName: 'ownerOf',
})

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"placeholderTokenUri"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useReadNftContractPlaceholderTokenUri =
  /*#__PURE__*/ createUseReadContract({
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'placeholderTokenUri',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"publicSale"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useReadNftContractPublicSale = /*#__PURE__*/ createUseReadContract(
  {
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'publicSale',
  },
)

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"publicSalePrice"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useReadNftContractPublicSalePrice =
  /*#__PURE__*/ createUseReadContract({
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'publicSalePrice',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"supportsInterface"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useReadNftContractSupportsInterface =
  /*#__PURE__*/ createUseReadContract({
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'supportsInterface',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"symbol"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useReadNftContractSymbol = /*#__PURE__*/ createUseReadContract({
  abi: nftContractAbi,
  address: nftContractAddress,
  functionName: 'symbol',
})

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"teamMinted"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useReadNftContractTeamMinted = /*#__PURE__*/ createUseReadContract(
  {
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'teamMinted',
  },
)

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"tokenURI"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useReadNftContractTokenUri = /*#__PURE__*/ createUseReadContract({
  abi: nftContractAbi,
  address: nftContractAddress,
  functionName: 'tokenURI',
})

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"tokensOfOwner"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useReadNftContractTokensOfOwner =
  /*#__PURE__*/ createUseReadContract({
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'tokensOfOwner',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"tokensOfOwnerIn"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useReadNftContractTokensOfOwnerIn =
  /*#__PURE__*/ createUseReadContract({
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'tokensOfOwnerIn',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"totalAirdropMint"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useReadNftContractTotalAirdropMint =
  /*#__PURE__*/ createUseReadContract({
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'totalAirdropMint',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"totalPublicMint"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useReadNftContractTotalPublicMint =
  /*#__PURE__*/ createUseReadContract({
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'totalPublicMint',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"totalSupply"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useReadNftContractTotalSupply =
  /*#__PURE__*/ createUseReadContract({
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'totalSupply',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"totalWhitelistMint"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useReadNftContractTotalWhitelistMint =
  /*#__PURE__*/ createUseReadContract({
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'totalWhitelistMint',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"whiteListSale"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useReadNftContractWhiteListSale =
  /*#__PURE__*/ createUseReadContract({
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'whiteListSale',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"whiteListSalePrice"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useReadNftContractWhiteListSalePrice =
  /*#__PURE__*/ createUseReadContract({
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'whiteListSalePrice',
  })

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link nftContractAbi}__
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useWriteNftContract = /*#__PURE__*/ createUseWriteContract({
  abi: nftContractAbi,
  address: nftContractAddress,
})

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"approve"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useWriteNftContractApprove = /*#__PURE__*/ createUseWriteContract({
  abi: nftContractAbi,
  address: nftContractAddress,
  functionName: 'approve',
})

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"claimAirdrop"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useWriteNftContractClaimAirdrop =
  /*#__PURE__*/ createUseWriteContract({
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'claimAirdrop',
  })

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"grantRole"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useWriteNftContractGrantRole =
  /*#__PURE__*/ createUseWriteContract({
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'grantRole',
  })

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"mint"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useWriteNftContractMint = /*#__PURE__*/ createUseWriteContract({
  abi: nftContractAbi,
  address: nftContractAddress,
  functionName: 'mint',
})

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"multiSendERC721"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useWriteNftContractMultiSendErc721 =
  /*#__PURE__*/ createUseWriteContract({
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'multiSendERC721',
  })

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"renounceRole"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useWriteNftContractRenounceRole =
  /*#__PURE__*/ createUseWriteContract({
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'renounceRole',
  })

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"revokeRole"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useWriteNftContractRevokeRole =
  /*#__PURE__*/ createUseWriteContract({
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'revokeRole',
  })

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"safeTransferFrom"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useWriteNftContractSafeTransferFrom =
  /*#__PURE__*/ createUseWriteContract({
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'safeTransferFrom',
  })

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"setApprovalForAll"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useWriteNftContractSetApprovalForAll =
  /*#__PURE__*/ createUseWriteContract({
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'setApprovalForAll',
  })

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"setMerkleProofs"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useWriteNftContractSetMerkleProofs =
  /*#__PURE__*/ createUseWriteContract({
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'setMerkleProofs',
  })

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"setMerkleRootAirDrop"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useWriteNftContractSetMerkleRootAirDrop =
  /*#__PURE__*/ createUseWriteContract({
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'setMerkleRootAirDrop',
  })

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"setMerkleRootWhiteList"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useWriteNftContractSetMerkleRootWhiteList =
  /*#__PURE__*/ createUseWriteContract({
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'setMerkleRootWhiteList',
  })

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"setPlaceHolderUri"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useWriteNftContractSetPlaceHolderUri =
  /*#__PURE__*/ createUseWriteContract({
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'setPlaceHolderUri',
  })

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"setPublicSalePrice"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useWriteNftContractSetPublicSalePrice =
  /*#__PURE__*/ createUseWriteContract({
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'setPublicSalePrice',
  })

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"setTokenUri"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useWriteNftContractSetTokenUri =
  /*#__PURE__*/ createUseWriteContract({
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'setTokenUri',
  })

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"setWhiteListSalePrice"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useWriteNftContractSetWhiteListSalePrice =
  /*#__PURE__*/ createUseWriteContract({
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'setWhiteListSalePrice',
  })

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"teamMint"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useWriteNftContractTeamMint = /*#__PURE__*/ createUseWriteContract(
  {
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'teamMint',
  },
)

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"toggleAirDrop"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useWriteNftContractToggleAirDrop =
  /*#__PURE__*/ createUseWriteContract({
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'toggleAirDrop',
  })

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"togglePublicSale"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useWriteNftContractTogglePublicSale =
  /*#__PURE__*/ createUseWriteContract({
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'togglePublicSale',
  })

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"toggleReveal"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useWriteNftContractToggleReveal =
  /*#__PURE__*/ createUseWriteContract({
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'toggleReveal',
  })

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"toggleWhiteListSale"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useWriteNftContractToggleWhiteListSale =
  /*#__PURE__*/ createUseWriteContract({
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'toggleWhiteListSale',
  })

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"transferFrom"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useWriteNftContractTransferFrom =
  /*#__PURE__*/ createUseWriteContract({
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'transferFrom',
  })

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"whitelistMint"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useWriteNftContractWhitelistMint =
  /*#__PURE__*/ createUseWriteContract({
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'whitelistMint',
  })

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"withdraw"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useWriteNftContractWithdraw = /*#__PURE__*/ createUseWriteContract(
  {
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'withdraw',
  },
)

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link nftContractAbi}__
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useSimulateNftContract = /*#__PURE__*/ createUseSimulateContract({
  abi: nftContractAbi,
  address: nftContractAddress,
})

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"approve"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useSimulateNftContractApprove =
  /*#__PURE__*/ createUseSimulateContract({
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'approve',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"claimAirdrop"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useSimulateNftContractClaimAirdrop =
  /*#__PURE__*/ createUseSimulateContract({
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'claimAirdrop',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"grantRole"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useSimulateNftContractGrantRole =
  /*#__PURE__*/ createUseSimulateContract({
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'grantRole',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"mint"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useSimulateNftContractMint =
  /*#__PURE__*/ createUseSimulateContract({
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'mint',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"multiSendERC721"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useSimulateNftContractMultiSendErc721 =
  /*#__PURE__*/ createUseSimulateContract({
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'multiSendERC721',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"renounceRole"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useSimulateNftContractRenounceRole =
  /*#__PURE__*/ createUseSimulateContract({
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'renounceRole',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"revokeRole"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useSimulateNftContractRevokeRole =
  /*#__PURE__*/ createUseSimulateContract({
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'revokeRole',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"safeTransferFrom"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useSimulateNftContractSafeTransferFrom =
  /*#__PURE__*/ createUseSimulateContract({
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'safeTransferFrom',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"setApprovalForAll"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useSimulateNftContractSetApprovalForAll =
  /*#__PURE__*/ createUseSimulateContract({
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'setApprovalForAll',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"setMerkleProofs"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useSimulateNftContractSetMerkleProofs =
  /*#__PURE__*/ createUseSimulateContract({
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'setMerkleProofs',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"setMerkleRootAirDrop"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useSimulateNftContractSetMerkleRootAirDrop =
  /*#__PURE__*/ createUseSimulateContract({
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'setMerkleRootAirDrop',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"setMerkleRootWhiteList"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useSimulateNftContractSetMerkleRootWhiteList =
  /*#__PURE__*/ createUseSimulateContract({
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'setMerkleRootWhiteList',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"setPlaceHolderUri"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useSimulateNftContractSetPlaceHolderUri =
  /*#__PURE__*/ createUseSimulateContract({
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'setPlaceHolderUri',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"setPublicSalePrice"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useSimulateNftContractSetPublicSalePrice =
  /*#__PURE__*/ createUseSimulateContract({
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'setPublicSalePrice',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"setTokenUri"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useSimulateNftContractSetTokenUri =
  /*#__PURE__*/ createUseSimulateContract({
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'setTokenUri',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"setWhiteListSalePrice"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useSimulateNftContractSetWhiteListSalePrice =
  /*#__PURE__*/ createUseSimulateContract({
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'setWhiteListSalePrice',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"teamMint"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useSimulateNftContractTeamMint =
  /*#__PURE__*/ createUseSimulateContract({
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'teamMint',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"toggleAirDrop"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useSimulateNftContractToggleAirDrop =
  /*#__PURE__*/ createUseSimulateContract({
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'toggleAirDrop',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"togglePublicSale"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useSimulateNftContractTogglePublicSale =
  /*#__PURE__*/ createUseSimulateContract({
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'togglePublicSale',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"toggleReveal"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useSimulateNftContractToggleReveal =
  /*#__PURE__*/ createUseSimulateContract({
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'toggleReveal',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"toggleWhiteListSale"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useSimulateNftContractToggleWhiteListSale =
  /*#__PURE__*/ createUseSimulateContract({
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'toggleWhiteListSale',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"transferFrom"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useSimulateNftContractTransferFrom =
  /*#__PURE__*/ createUseSimulateContract({
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'transferFrom',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"whitelistMint"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useSimulateNftContractWhitelistMint =
  /*#__PURE__*/ createUseSimulateContract({
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'whitelistMint',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link nftContractAbi}__ and `functionName` set to `"withdraw"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useSimulateNftContractWithdraw =
  /*#__PURE__*/ createUseSimulateContract({
    abi: nftContractAbi,
    address: nftContractAddress,
    functionName: 'withdraw',
  })

/**
 * Wraps __{@link useWatchContractEvent}__ with `abi` set to __{@link nftContractAbi}__
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useWatchNftContractEvent =
  /*#__PURE__*/ createUseWatchContractEvent({
    abi: nftContractAbi,
    address: nftContractAddress,
  })

/**
 * Wraps __{@link useWatchContractEvent}__ with `abi` set to __{@link nftContractAbi}__ and `eventName` set to `"Approval"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useWatchNftContractApprovalEvent =
  /*#__PURE__*/ createUseWatchContractEvent({
    abi: nftContractAbi,
    address: nftContractAddress,
    eventName: 'Approval',
  })

/**
 * Wraps __{@link useWatchContractEvent}__ with `abi` set to __{@link nftContractAbi}__ and `eventName` set to `"ApprovalForAll"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useWatchNftContractApprovalForAllEvent =
  /*#__PURE__*/ createUseWatchContractEvent({
    abi: nftContractAbi,
    address: nftContractAddress,
    eventName: 'ApprovalForAll',
  })

/**
 * Wraps __{@link useWatchContractEvent}__ with `abi` set to __{@link nftContractAbi}__ and `eventName` set to `"ClaimAirdrop"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useWatchNftContractClaimAirdropEvent =
  /*#__PURE__*/ createUseWatchContractEvent({
    abi: nftContractAbi,
    address: nftContractAddress,
    eventName: 'ClaimAirdrop',
  })

/**
 * Wraps __{@link useWatchContractEvent}__ with `abi` set to __{@link nftContractAbi}__ and `eventName` set to `"ConsecutiveTransfer"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useWatchNftContractConsecutiveTransferEvent =
  /*#__PURE__*/ createUseWatchContractEvent({
    abi: nftContractAbi,
    address: nftContractAddress,
    eventName: 'ConsecutiveTransfer',
  })

/**
 * Wraps __{@link useWatchContractEvent}__ with `abi` set to __{@link nftContractAbi}__ and `eventName` set to `"Mint"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useWatchNftContractMintEvent =
  /*#__PURE__*/ createUseWatchContractEvent({
    abi: nftContractAbi,
    address: nftContractAddress,
    eventName: 'Mint',
  })

/**
 * Wraps __{@link useWatchContractEvent}__ with `abi` set to __{@link nftContractAbi}__ and `eventName` set to `"RoleAdminChanged"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useWatchNftContractRoleAdminChangedEvent =
  /*#__PURE__*/ createUseWatchContractEvent({
    abi: nftContractAbi,
    address: nftContractAddress,
    eventName: 'RoleAdminChanged',
  })

/**
 * Wraps __{@link useWatchContractEvent}__ with `abi` set to __{@link nftContractAbi}__ and `eventName` set to `"RoleGranted"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useWatchNftContractRoleGrantedEvent =
  /*#__PURE__*/ createUseWatchContractEvent({
    abi: nftContractAbi,
    address: nftContractAddress,
    eventName: 'RoleGranted',
  })

/**
 * Wraps __{@link useWatchContractEvent}__ with `abi` set to __{@link nftContractAbi}__ and `eventName` set to `"RoleRevoked"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useWatchNftContractRoleRevokedEvent =
  /*#__PURE__*/ createUseWatchContractEvent({
    abi: nftContractAbi,
    address: nftContractAddress,
    eventName: 'RoleRevoked',
  })

/**
 * Wraps __{@link useWatchContractEvent}__ with `abi` set to __{@link nftContractAbi}__ and `eventName` set to `"SentNFT"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useWatchNftContractSentNftEvent =
  /*#__PURE__*/ createUseWatchContractEvent({
    abi: nftContractAbi,
    address: nftContractAddress,
    eventName: 'SentNFT',
  })

/**
 * Wraps __{@link useWatchContractEvent}__ with `abi` set to __{@link nftContractAbi}__ and `eventName` set to `"SetAirDropState"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useWatchNftContractSetAirDropStateEvent =
  /*#__PURE__*/ createUseWatchContractEvent({
    abi: nftContractAbi,
    address: nftContractAddress,
    eventName: 'SetAirDropState',
  })

/**
 * Wraps __{@link useWatchContractEvent}__ with `abi` set to __{@link nftContractAbi}__ and `eventName` set to `"SetMerkleProofs"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useWatchNftContractSetMerkleProofsEvent =
  /*#__PURE__*/ createUseWatchContractEvent({
    abi: nftContractAbi,
    address: nftContractAddress,
    eventName: 'SetMerkleProofs',
  })

/**
 * Wraps __{@link useWatchContractEvent}__ with `abi` set to __{@link nftContractAbi}__ and `eventName` set to `"SetMerkleRootAirDrop"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useWatchNftContractSetMerkleRootAirDropEvent =
  /*#__PURE__*/ createUseWatchContractEvent({
    abi: nftContractAbi,
    address: nftContractAddress,
    eventName: 'SetMerkleRootAirDrop',
  })

/**
 * Wraps __{@link useWatchContractEvent}__ with `abi` set to __{@link nftContractAbi}__ and `eventName` set to `"SetMerkleRootWhiteList"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useWatchNftContractSetMerkleRootWhiteListEvent =
  /*#__PURE__*/ createUseWatchContractEvent({
    abi: nftContractAbi,
    address: nftContractAddress,
    eventName: 'SetMerkleRootWhiteList',
  })

/**
 * Wraps __{@link useWatchContractEvent}__ with `abi` set to __{@link nftContractAbi}__ and `eventName` set to `"SetPlaceHolderUri"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useWatchNftContractSetPlaceHolderUriEvent =
  /*#__PURE__*/ createUseWatchContractEvent({
    abi: nftContractAbi,
    address: nftContractAddress,
    eventName: 'SetPlaceHolderUri',
  })

/**
 * Wraps __{@link useWatchContractEvent}__ with `abi` set to __{@link nftContractAbi}__ and `eventName` set to `"SetPublicSalePrice"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useWatchNftContractSetPublicSalePriceEvent =
  /*#__PURE__*/ createUseWatchContractEvent({
    abi: nftContractAbi,
    address: nftContractAddress,
    eventName: 'SetPublicSalePrice',
  })

/**
 * Wraps __{@link useWatchContractEvent}__ with `abi` set to __{@link nftContractAbi}__ and `eventName` set to `"SetPublicSaleState"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useWatchNftContractSetPublicSaleStateEvent =
  /*#__PURE__*/ createUseWatchContractEvent({
    abi: nftContractAbi,
    address: nftContractAddress,
    eventName: 'SetPublicSaleState',
  })

/**
 * Wraps __{@link useWatchContractEvent}__ with `abi` set to __{@link nftContractAbi}__ and `eventName` set to `"SetTokenUri"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useWatchNftContractSetTokenUriEvent =
  /*#__PURE__*/ createUseWatchContractEvent({
    abi: nftContractAbi,
    address: nftContractAddress,
    eventName: 'SetTokenUri',
  })

/**
 * Wraps __{@link useWatchContractEvent}__ with `abi` set to __{@link nftContractAbi}__ and `eventName` set to `"SetWhiteListSalePrice"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useWatchNftContractSetWhiteListSalePriceEvent =
  /*#__PURE__*/ createUseWatchContractEvent({
    abi: nftContractAbi,
    address: nftContractAddress,
    eventName: 'SetWhiteListSalePrice',
  })

/**
 * Wraps __{@link useWatchContractEvent}__ with `abi` set to __{@link nftContractAbi}__ and `eventName` set to `"SetWhiteListSaleState"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useWatchNftContractSetWhiteListSaleStateEvent =
  /*#__PURE__*/ createUseWatchContractEvent({
    abi: nftContractAbi,
    address: nftContractAddress,
    eventName: 'SetWhiteListSaleState',
  })

/**
 * Wraps __{@link useWatchContractEvent}__ with `abi` set to __{@link nftContractAbi}__ and `eventName` set to `"ToggleReveal"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useWatchNftContractToggleRevealEvent =
  /*#__PURE__*/ createUseWatchContractEvent({
    abi: nftContractAbi,
    address: nftContractAddress,
    eventName: 'ToggleReveal',
  })

/**
 * Wraps __{@link useWatchContractEvent}__ with `abi` set to __{@link nftContractAbi}__ and `eventName` set to `"Transfer"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useWatchNftContractTransferEvent =
  /*#__PURE__*/ createUseWatchContractEvent({
    abi: nftContractAbi,
    address: nftContractAddress,
    eventName: 'Transfer',
  })

/**
 * Wraps __{@link useWatchContractEvent}__ with `abi` set to __{@link nftContractAbi}__ and `eventName` set to `"WhiteListMint"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useWatchNftContractWhiteListMintEvent =
  /*#__PURE__*/ createUseWatchContractEvent({
    abi: nftContractAbi,
    address: nftContractAddress,
    eventName: 'WhiteListMint',
  })

/**
 * Wraps __{@link useWatchContractEvent}__ with `abi` set to __{@link nftContractAbi}__ and `eventName` set to `"Withdraw"`
 *
 * [__View Contract on Arbitrum Sepolia Arbiscan__](https://sepolia.arbiscan.io/address/0x0b6E5e56D41a978b93ACDab0e9f1d1C67AdadE25)
 */
export const useWatchNftContractWithdrawEvent =
  /*#__PURE__*/ createUseWatchContractEvent({
    abi: nftContractAbi,
    address: nftContractAddress,
    eventName: 'Withdraw',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link tradeContractAbi}__
 *
 * - [__View Contract on Polygon Amoy Polygon Scan__](https://amoy.polygonscan.com/address/0x89CA69458f187085C10B87D94A8C60a6461F0068)
 * - [__View Contract on Sepolia Etherscan__](https://sepolia.etherscan.io/address/0x48aAc2068D5BA2424d8244A5C4577f13b49D6abC)
 */
export const useReadTradeContract = /*#__PURE__*/ createUseReadContract({
  abi: tradeContractAbi,
  address: tradeContractAddress,
})

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link tradeContractAbi}__ and `functionName` set to `"balanceTracker"`
 *
 * - [__View Contract on Polygon Amoy Polygon Scan__](https://amoy.polygonscan.com/address/0x89CA69458f187085C10B87D94A8C60a6461F0068)
 * - [__View Contract on Sepolia Etherscan__](https://sepolia.etherscan.io/address/0x48aAc2068D5BA2424d8244A5C4577f13b49D6abC)
 */
export const useReadTradeContractBalanceTracker =
  /*#__PURE__*/ createUseReadContract({
    abi: tradeContractAbi,
    address: tradeContractAddress,
    functionName: 'balanceTracker',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link tradeContractAbi}__ and `functionName` set to `"feeBasisPoints"`
 *
 * - [__View Contract on Polygon Amoy Polygon Scan__](https://amoy.polygonscan.com/address/0x89CA69458f187085C10B87D94A8C60a6461F0068)
 * - [__View Contract on Sepolia Etherscan__](https://sepolia.etherscan.io/address/0x48aAc2068D5BA2424d8244A5C4577f13b49D6abC)
 */
export const useReadTradeContractFeeBasisPoints =
  /*#__PURE__*/ createUseReadContract({
    abi: tradeContractAbi,
    address: tradeContractAddress,
    functionName: 'feeBasisPoints',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link tradeContractAbi}__ and `functionName` set to `"feeTracker"`
 *
 * - [__View Contract on Polygon Amoy Polygon Scan__](https://amoy.polygonscan.com/address/0x89CA69458f187085C10B87D94A8C60a6461F0068)
 * - [__View Contract on Sepolia Etherscan__](https://sepolia.etherscan.io/address/0x48aAc2068D5BA2424d8244A5C4577f13b49D6abC)
 */
export const useReadTradeContractFeeTracker =
  /*#__PURE__*/ createUseReadContract({
    abi: tradeContractAbi,
    address: tradeContractAddress,
    functionName: 'feeTracker',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link tradeContractAbi}__ and `functionName` set to `"getOfferDetails"`
 *
 * - [__View Contract on Polygon Amoy Polygon Scan__](https://amoy.polygonscan.com/address/0x89CA69458f187085C10B87D94A8C60a6461F0068)
 * - [__View Contract on Sepolia Etherscan__](https://sepolia.etherscan.io/address/0x48aAc2068D5BA2424d8244A5C4577f13b49D6abC)
 */
export const useReadTradeContractGetOfferDetails =
  /*#__PURE__*/ createUseReadContract({
    abi: tradeContractAbi,
    address: tradeContractAddress,
    functionName: 'getOfferDetails',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link tradeContractAbi}__ and `functionName` set to `"getOptionalTakerTrades"`
 *
 * - [__View Contract on Polygon Amoy Polygon Scan__](https://amoy.polygonscan.com/address/0x89CA69458f187085C10B87D94A8C60a6461F0068)
 * - [__View Contract on Sepolia Etherscan__](https://sepolia.etherscan.io/address/0x48aAc2068D5BA2424d8244A5C4577f13b49D6abC)
 */
export const useReadTradeContractGetOptionalTakerTrades =
  /*#__PURE__*/ createUseReadContract({
    abi: tradeContractAbi,
    address: tradeContractAddress,
    functionName: 'getOptionalTakerTrades',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link tradeContractAbi}__ and `functionName` set to `"getUserTrades"`
 *
 * - [__View Contract on Polygon Amoy Polygon Scan__](https://amoy.polygonscan.com/address/0x89CA69458f187085C10B87D94A8C60a6461F0068)
 * - [__View Contract on Sepolia Etherscan__](https://sepolia.etherscan.io/address/0x48aAc2068D5BA2424d8244A5C4577f13b49D6abC)
 */
export const useReadTradeContractGetUserTrades =
  /*#__PURE__*/ createUseReadContract({
    abi: tradeContractAbi,
    address: tradeContractAddress,
    functionName: 'getUserTrades',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link tradeContractAbi}__ and `functionName` set to `"isOwner"`
 *
 * - [__View Contract on Polygon Amoy Polygon Scan__](https://amoy.polygonscan.com/address/0x89CA69458f187085C10B87D94A8C60a6461F0068)
 * - [__View Contract on Sepolia Etherscan__](https://sepolia.etherscan.io/address/0x48aAc2068D5BA2424d8244A5C4577f13b49D6abC)
 */
export const useReadTradeContractIsOwner = /*#__PURE__*/ createUseReadContract({
  abi: tradeContractAbi,
  address: tradeContractAddress,
  functionName: 'isOwner',
})

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link tradeContractAbi}__ and `functionName` set to `"offers"`
 *
 * - [__View Contract on Polygon Amoy Polygon Scan__](https://amoy.polygonscan.com/address/0x89CA69458f187085C10B87D94A8C60a6461F0068)
 * - [__View Contract on Sepolia Etherscan__](https://sepolia.etherscan.io/address/0x48aAc2068D5BA2424d8244A5C4577f13b49D6abC)
 */
export const useReadTradeContractOffers = /*#__PURE__*/ createUseReadContract({
  abi: tradeContractAbi,
  address: tradeContractAddress,
  functionName: 'offers',
})

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link tradeContractAbi}__ and `functionName` set to `"optionalTradeTracker"`
 *
 * - [__View Contract on Polygon Amoy Polygon Scan__](https://amoy.polygonscan.com/address/0x89CA69458f187085C10B87D94A8C60a6461F0068)
 * - [__View Contract on Sepolia Etherscan__](https://sepolia.etherscan.io/address/0x48aAc2068D5BA2424d8244A5C4577f13b49D6abC)
 */
export const useReadTradeContractOptionalTradeTracker =
  /*#__PURE__*/ createUseReadContract({
    abi: tradeContractAbi,
    address: tradeContractAddress,
    functionName: 'optionalTradeTracker',
  })

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link tradeContractAbi}__ and `functionName` set to `"owner"`
 *
 * - [__View Contract on Polygon Amoy Polygon Scan__](https://amoy.polygonscan.com/address/0x89CA69458f187085C10B87D94A8C60a6461F0068)
 * - [__View Contract on Sepolia Etherscan__](https://sepolia.etherscan.io/address/0x48aAc2068D5BA2424d8244A5C4577f13b49D6abC)
 */
export const useReadTradeContractOwner = /*#__PURE__*/ createUseReadContract({
  abi: tradeContractAbi,
  address: tradeContractAddress,
  functionName: 'owner',
})

/**
 * Wraps __{@link useReadContract}__ with `abi` set to __{@link tradeContractAbi}__ and `functionName` set to `"tradeTracker"`
 *
 * - [__View Contract on Polygon Amoy Polygon Scan__](https://amoy.polygonscan.com/address/0x89CA69458f187085C10B87D94A8C60a6461F0068)
 * - [__View Contract on Sepolia Etherscan__](https://sepolia.etherscan.io/address/0x48aAc2068D5BA2424d8244A5C4577f13b49D6abC)
 */
export const useReadTradeContractTradeTracker =
  /*#__PURE__*/ createUseReadContract({
    abi: tradeContractAbi,
    address: tradeContractAddress,
    functionName: 'tradeTracker',
  })

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link tradeContractAbi}__
 *
 * - [__View Contract on Polygon Amoy Polygon Scan__](https://amoy.polygonscan.com/address/0x89CA69458f187085C10B87D94A8C60a6461F0068)
 * - [__View Contract on Sepolia Etherscan__](https://sepolia.etherscan.io/address/0x48aAc2068D5BA2424d8244A5C4577f13b49D6abC)
 */
export const useWriteTradeContract = /*#__PURE__*/ createUseWriteContract({
  abi: tradeContractAbi,
  address: tradeContractAddress,
})

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link tradeContractAbi}__ and `functionName` set to `"cancelTrade"`
 *
 * - [__View Contract on Polygon Amoy Polygon Scan__](https://amoy.polygonscan.com/address/0x89CA69458f187085C10B87D94A8C60a6461F0068)
 * - [__View Contract on Sepolia Etherscan__](https://sepolia.etherscan.io/address/0x48aAc2068D5BA2424d8244A5C4577f13b49D6abC)
 */
export const useWriteTradeContractCancelTrade =
  /*#__PURE__*/ createUseWriteContract({
    abi: tradeContractAbi,
    address: tradeContractAddress,
    functionName: 'cancelTrade',
  })

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link tradeContractAbi}__ and `functionName` set to `"claimFees"`
 *
 * - [__View Contract on Polygon Amoy Polygon Scan__](https://amoy.polygonscan.com/address/0x89CA69458f187085C10B87D94A8C60a6461F0068)
 * - [__View Contract on Sepolia Etherscan__](https://sepolia.etherscan.io/address/0x48aAc2068D5BA2424d8244A5C4577f13b49D6abC)
 */
export const useWriteTradeContractClaimFees =
  /*#__PURE__*/ createUseWriteContract({
    abi: tradeContractAbi,
    address: tradeContractAddress,
    functionName: 'claimFees',
  })

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link tradeContractAbi}__ and `functionName` set to `"initiateTrade"`
 *
 * - [__View Contract on Polygon Amoy Polygon Scan__](https://amoy.polygonscan.com/address/0x89CA69458f187085C10B87D94A8C60a6461F0068)
 * - [__View Contract on Sepolia Etherscan__](https://sepolia.etherscan.io/address/0x48aAc2068D5BA2424d8244A5C4577f13b49D6abC)
 */
export const useWriteTradeContractInitiateTrade =
  /*#__PURE__*/ createUseWriteContract({
    abi: tradeContractAbi,
    address: tradeContractAddress,
    functionName: 'initiateTrade',
  })

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link tradeContractAbi}__ and `functionName` set to `"reclaimToken"`
 *
 * - [__View Contract on Polygon Amoy Polygon Scan__](https://amoy.polygonscan.com/address/0x89CA69458f187085C10B87D94A8C60a6461F0068)
 * - [__View Contract on Sepolia Etherscan__](https://sepolia.etherscan.io/address/0x48aAc2068D5BA2424d8244A5C4577f13b49D6abC)
 */
export const useWriteTradeContractReclaimToken =
  /*#__PURE__*/ createUseWriteContract({
    abi: tradeContractAbi,
    address: tradeContractAddress,
    functionName: 'reclaimToken',
  })

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link tradeContractAbi}__ and `functionName` set to `"renounceOwnership"`
 *
 * - [__View Contract on Polygon Amoy Polygon Scan__](https://amoy.polygonscan.com/address/0x89CA69458f187085C10B87D94A8C60a6461F0068)
 * - [__View Contract on Sepolia Etherscan__](https://sepolia.etherscan.io/address/0x48aAc2068D5BA2424d8244A5C4577f13b49D6abC)
 */
export const useWriteTradeContractRenounceOwnership =
  /*#__PURE__*/ createUseWriteContract({
    abi: tradeContractAbi,
    address: tradeContractAddress,
    functionName: 'renounceOwnership',
  })

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link tradeContractAbi}__ and `functionName` set to `"take"`
 *
 * - [__View Contract on Polygon Amoy Polygon Scan__](https://amoy.polygonscan.com/address/0x89CA69458f187085C10B87D94A8C60a6461F0068)
 * - [__View Contract on Sepolia Etherscan__](https://sepolia.etherscan.io/address/0x48aAc2068D5BA2424d8244A5C4577f13b49D6abC)
 */
export const useWriteTradeContractTake = /*#__PURE__*/ createUseWriteContract({
  abi: tradeContractAbi,
  address: tradeContractAddress,
  functionName: 'take',
})

/**
 * Wraps __{@link useWriteContract}__ with `abi` set to __{@link tradeContractAbi}__ and `functionName` set to `"transferOwnership"`
 *
 * - [__View Contract on Polygon Amoy Polygon Scan__](https://amoy.polygonscan.com/address/0x89CA69458f187085C10B87D94A8C60a6461F0068)
 * - [__View Contract on Sepolia Etherscan__](https://sepolia.etherscan.io/address/0x48aAc2068D5BA2424d8244A5C4577f13b49D6abC)
 */
export const useWriteTradeContractTransferOwnership =
  /*#__PURE__*/ createUseWriteContract({
    abi: tradeContractAbi,
    address: tradeContractAddress,
    functionName: 'transferOwnership',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link tradeContractAbi}__
 *
 * - [__View Contract on Polygon Amoy Polygon Scan__](https://amoy.polygonscan.com/address/0x89CA69458f187085C10B87D94A8C60a6461F0068)
 * - [__View Contract on Sepolia Etherscan__](https://sepolia.etherscan.io/address/0x48aAc2068D5BA2424d8244A5C4577f13b49D6abC)
 */
export const useSimulateTradeContract = /*#__PURE__*/ createUseSimulateContract(
  { abi: tradeContractAbi, address: tradeContractAddress },
)

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link tradeContractAbi}__ and `functionName` set to `"cancelTrade"`
 *
 * - [__View Contract on Polygon Amoy Polygon Scan__](https://amoy.polygonscan.com/address/0x89CA69458f187085C10B87D94A8C60a6461F0068)
 * - [__View Contract on Sepolia Etherscan__](https://sepolia.etherscan.io/address/0x48aAc2068D5BA2424d8244A5C4577f13b49D6abC)
 */
export const useSimulateTradeContractCancelTrade =
  /*#__PURE__*/ createUseSimulateContract({
    abi: tradeContractAbi,
    address: tradeContractAddress,
    functionName: 'cancelTrade',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link tradeContractAbi}__ and `functionName` set to `"claimFees"`
 *
 * - [__View Contract on Polygon Amoy Polygon Scan__](https://amoy.polygonscan.com/address/0x89CA69458f187085C10B87D94A8C60a6461F0068)
 * - [__View Contract on Sepolia Etherscan__](https://sepolia.etherscan.io/address/0x48aAc2068D5BA2424d8244A5C4577f13b49D6abC)
 */
export const useSimulateTradeContractClaimFees =
  /*#__PURE__*/ createUseSimulateContract({
    abi: tradeContractAbi,
    address: tradeContractAddress,
    functionName: 'claimFees',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link tradeContractAbi}__ and `functionName` set to `"initiateTrade"`
 *
 * - [__View Contract on Polygon Amoy Polygon Scan__](https://amoy.polygonscan.com/address/0x89CA69458f187085C10B87D94A8C60a6461F0068)
 * - [__View Contract on Sepolia Etherscan__](https://sepolia.etherscan.io/address/0x48aAc2068D5BA2424d8244A5C4577f13b49D6abC)
 */
export const useSimulateTradeContractInitiateTrade =
  /*#__PURE__*/ createUseSimulateContract({
    abi: tradeContractAbi,
    address: tradeContractAddress,
    functionName: 'initiateTrade',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link tradeContractAbi}__ and `functionName` set to `"reclaimToken"`
 *
 * - [__View Contract on Polygon Amoy Polygon Scan__](https://amoy.polygonscan.com/address/0x89CA69458f187085C10B87D94A8C60a6461F0068)
 * - [__View Contract on Sepolia Etherscan__](https://sepolia.etherscan.io/address/0x48aAc2068D5BA2424d8244A5C4577f13b49D6abC)
 */
export const useSimulateTradeContractReclaimToken =
  /*#__PURE__*/ createUseSimulateContract({
    abi: tradeContractAbi,
    address: tradeContractAddress,
    functionName: 'reclaimToken',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link tradeContractAbi}__ and `functionName` set to `"renounceOwnership"`
 *
 * - [__View Contract on Polygon Amoy Polygon Scan__](https://amoy.polygonscan.com/address/0x89CA69458f187085C10B87D94A8C60a6461F0068)
 * - [__View Contract on Sepolia Etherscan__](https://sepolia.etherscan.io/address/0x48aAc2068D5BA2424d8244A5C4577f13b49D6abC)
 */
export const useSimulateTradeContractRenounceOwnership =
  /*#__PURE__*/ createUseSimulateContract({
    abi: tradeContractAbi,
    address: tradeContractAddress,
    functionName: 'renounceOwnership',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link tradeContractAbi}__ and `functionName` set to `"take"`
 *
 * - [__View Contract on Polygon Amoy Polygon Scan__](https://amoy.polygonscan.com/address/0x89CA69458f187085C10B87D94A8C60a6461F0068)
 * - [__View Contract on Sepolia Etherscan__](https://sepolia.etherscan.io/address/0x48aAc2068D5BA2424d8244A5C4577f13b49D6abC)
 */
export const useSimulateTradeContractTake =
  /*#__PURE__*/ createUseSimulateContract({
    abi: tradeContractAbi,
    address: tradeContractAddress,
    functionName: 'take',
  })

/**
 * Wraps __{@link useSimulateContract}__ with `abi` set to __{@link tradeContractAbi}__ and `functionName` set to `"transferOwnership"`
 *
 * - [__View Contract on Polygon Amoy Polygon Scan__](https://amoy.polygonscan.com/address/0x89CA69458f187085C10B87D94A8C60a6461F0068)
 * - [__View Contract on Sepolia Etherscan__](https://sepolia.etherscan.io/address/0x48aAc2068D5BA2424d8244A5C4577f13b49D6abC)
 */
export const useSimulateTradeContractTransferOwnership =
  /*#__PURE__*/ createUseSimulateContract({
    abi: tradeContractAbi,
    address: tradeContractAddress,
    functionName: 'transferOwnership',
  })

/**
 * Wraps __{@link useWatchContractEvent}__ with `abi` set to __{@link tradeContractAbi}__
 *
 * - [__View Contract on Polygon Amoy Polygon Scan__](https://amoy.polygonscan.com/address/0x89CA69458f187085C10B87D94A8C60a6461F0068)
 * - [__View Contract on Sepolia Etherscan__](https://sepolia.etherscan.io/address/0x48aAc2068D5BA2424d8244A5C4577f13b49D6abC)
 */
export const useWatchTradeContractEvent =
  /*#__PURE__*/ createUseWatchContractEvent({
    abi: tradeContractAbi,
    address: tradeContractAddress,
  })

/**
 * Wraps __{@link useWatchContractEvent}__ with `abi` set to __{@link tradeContractAbi}__ and `eventName` set to `"OfferCancelled"`
 *
 * - [__View Contract on Polygon Amoy Polygon Scan__](https://amoy.polygonscan.com/address/0x89CA69458f187085C10B87D94A8C60a6461F0068)
 * - [__View Contract on Sepolia Etherscan__](https://sepolia.etherscan.io/address/0x48aAc2068D5BA2424d8244A5C4577f13b49D6abC)
 */
export const useWatchTradeContractOfferCancelledEvent =
  /*#__PURE__*/ createUseWatchContractEvent({
    abi: tradeContractAbi,
    address: tradeContractAddress,
    eventName: 'OfferCancelled',
  })

/**
 * Wraps __{@link useWatchContractEvent}__ with `abi` set to __{@link tradeContractAbi}__ and `eventName` set to `"OfferCreated"`
 *
 * - [__View Contract on Polygon Amoy Polygon Scan__](https://amoy.polygonscan.com/address/0x89CA69458f187085C10B87D94A8C60a6461F0068)
 * - [__View Contract on Sepolia Etherscan__](https://sepolia.etherscan.io/address/0x48aAc2068D5BA2424d8244A5C4577f13b49D6abC)
 */
export const useWatchTradeContractOfferCreatedEvent =
  /*#__PURE__*/ createUseWatchContractEvent({
    abi: tradeContractAbi,
    address: tradeContractAddress,
    eventName: 'OfferCreated',
  })

/**
 * Wraps __{@link useWatchContractEvent}__ with `abi` set to __{@link tradeContractAbi}__ and `eventName` set to `"OfferTaken"`
 *
 * - [__View Contract on Polygon Amoy Polygon Scan__](https://amoy.polygonscan.com/address/0x89CA69458f187085C10B87D94A8C60a6461F0068)
 * - [__View Contract on Sepolia Etherscan__](https://sepolia.etherscan.io/address/0x48aAc2068D5BA2424d8244A5C4577f13b49D6abC)
 */
export const useWatchTradeContractOfferTakenEvent =
  /*#__PURE__*/ createUseWatchContractEvent({
    abi: tradeContractAbi,
    address: tradeContractAddress,
    eventName: 'OfferTaken',
  })

/**
 * Wraps __{@link useWatchContractEvent}__ with `abi` set to __{@link tradeContractAbi}__ and `eventName` set to `"OwnershipTransferred"`
 *
 * - [__View Contract on Polygon Amoy Polygon Scan__](https://amoy.polygonscan.com/address/0x89CA69458f187085C10B87D94A8C60a6461F0068)
 * - [__View Contract on Sepolia Etherscan__](https://sepolia.etherscan.io/address/0x48aAc2068D5BA2424d8244A5C4577f13b49D6abC)
 */
export const useWatchTradeContractOwnershipTransferredEvent =
  /*#__PURE__*/ createUseWatchContractEvent({
    abi: tradeContractAbi,
    address: tradeContractAddress,
    eventName: 'OwnershipTransferred',
  })
