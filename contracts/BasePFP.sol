// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {ERC721} from "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import {ERC721URIStorage} from "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import {ReentrancyGuard} from "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

/// @notice Draft paid mint collection. Review, compile and test before deployment.
contract BasePFP is ERC721URIStorage, ReentrancyGuard {
    uint256 public constant MINT_PRICE = 0.0005 ether;
    address payable public immutable payoutRecipient;
    uint256 public immutable maxSupply;
    uint256 public totalMinted;

    error InvalidRecipient();
    error InvalidSupply();
    error WrongPayment(uint256 expected, uint256 received);
    error SoldOut();
    error InvalidMetadataURI();
    error Unauthorized();
    error WithdrawalFailed();

    event Minted(address indexed minter, uint256 indexed tokenId, string metadataURI);
    event ProceedsWithdrawn(address indexed recipient, uint256 amount);

    /// @param recipient_ Public Base address controlled by the project owner.
    /// @param maxSupply_ Maximum number of NFTs available to mint.
    constructor(address payable recipient_, uint256 maxSupply_) ERC721("Base PFP Studio", "BPFPS") {
        if (recipient_ == address(0)) revert InvalidRecipient();
        if (maxSupply_ == 0) revert InvalidSupply();
        payoutRecipient = recipient_;
        maxSupply = maxSupply_;
    }

    /// @notice Mint to the caller with an IPFS metadata URI. Price excludes gas.
    function mint(string calldata metadataURI) external payable nonReentrant returns (uint256 tokenId) {
        if (msg.value != MINT_PRICE) revert WrongPayment(MINT_PRICE, msg.value);
        if (totalMinted >= maxSupply) revert SoldOut();
        bytes calldata uri = bytes(metadataURI);
        if (uri.length < 8 || uri.length > 200 || keccak256(uri[:7]) != keccak256("ipfs://")) {
            revert InvalidMetadataURI();
        }
        tokenId = ++totalMinted;
        _safeMint(msg.sender, tokenId);
        _setTokenURI(tokenId, metadataURI);
        emit Minted(msg.sender, tokenId, metadataURI);
    }

    /// @notice Only the immutable project recipient may withdraw accrued mint revenue.
    function withdraw() external nonReentrant {
        if (msg.sender != payoutRecipient) revert Unauthorized();
        uint256 amount = address(this).balance;
        if (amount == 0) return;
        (bool success, ) = payoutRecipient.call{value: amount}("");
        if (!success) revert WithdrawalFailed();
        emit ProceedsWithdrawn(payoutRecipient, amount);
    }
}
