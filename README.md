# AQIO PFP Maker

[Open the avatar studio](https://aqio.luxegecko512.chatgpt.site) · [BaseScan contract](https://basescan.org/address/0x78A29E1437d7CB2c99B2D8027E8F986075942d0b)

Create a 1024 × 1024 profile picture in your browser. Choose a character or upload an image, adjust its position, try outfits and backgrounds, then download a PNG. Editing and exporting require no wallet.

## Try it locally

Run `python3 -m http.server 8080 --directory dist` from the repository root. Open http://localhost:8080 and try Randomize, Undo and Redo. No build step is required.

## Optional NFT flow

Export metadata, pin the JSON publicly on IPFS and paste its CID or Pinata link. Preview the pinned image before connecting a wallet. The pinned file determines what gets minted. Avoid publishing private images.

The app targets Base Mainnet (8453). A mint costs 0.0005 ETH plus gas. The contract is unaudited. An earlier deployment triggered a wallet warning. Stop if your wallet displays a warning. Check pending transactions on BaseScan before retrying.

The app appends Builder Code `bc_o1pxc0vm` to mint calldata. Dashboard attribution and grant eligibility remain unverified.

## Checks

Run `node --test tests/*.cjs` with Node.js 22. Tests cover mock wallet behavior, IPFS preview, mint encoding and editor history. They do not send transactions or verify a live mint.

The static app lives in dist. Solidity source and deployment settings live in contracts. See dist/ethers-LICENSE.md for the bundled library license.
