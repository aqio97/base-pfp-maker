// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;
import {Test} from "forge-std/Test.sol";
import {BasePFP} from "../BasePFP.sol";

contract BasePFPTest is Test {
    BasePFP nft;
    address payable recipient = payable(address(0x1234));
    address minter = address(0x5678);
    string constant URI = "ipfs://bafybeiexampletestonly";

    function setUp() public {
        nft = new BasePFP(recipient, 1);
        vm.deal(minter, 1 ether);
    }

    function test_MintAndWithdraw() public {
        vm.prank(minter);
        uint256 id = nft.mint{value: 0.0005 ether}(URI);
        assertEq(id, 1);
        assertEq(nft.ownerOf(id), minter);
        assertEq(nft.tokenURI(id), URI);
        assertEq(nft.totalMinted(), 1);
        assertEq(address(nft).balance, 0.0005 ether);
        uint256 beforeBalance = recipient.balance;
        vm.prank(recipient);
        nft.withdraw();
        assertEq(recipient.balance - beforeBalance, 0.0005 ether);
        assertEq(address(nft).balance, 0);
    }

    function test_RejectWrongPrice() public {
        vm.prank(minter);
        vm.expectRevert(abi.encodeWithSelector(BasePFP.WrongPayment.selector, 0.0005 ether, 0.0004 ether));
        nft.mint{value: 0.0004 ether}(URI);
    }

    function test_RejectNonIPFS() public {
        vm.prank(minter);
        vm.expectRevert(BasePFP.InvalidMetadataURI.selector);
        nft.mint{value: 0.0005 ether}("https://example.com/metadata.json");
    }

    function test_RejectUnauthorizedWithdrawal() public {
        vm.prank(minter);
        vm.expectRevert(BasePFP.Unauthorized.selector);
        nft.withdraw();
    }

    function test_RejectSoldOut() public {
        vm.startPrank(minter);
        nft.mint{value: 0.0005 ether}(URI);
        vm.expectRevert(BasePFP.SoldOut.selector);
        nft.mint{value: 0.0005 ether}(URI);
        vm.stopPrank();
    }
}
