import type { Subject } from '@/types/content';
import { bcModule01LedgerMerkle } from './01-ledger-foundations-merkle-verkle-state';
import { bcModule02UtxoAccountMove } from './02-utxo-account-resource-state-machines';
import { bcModule03P2pMempoolsFees } from './03-p2p-gossip-mempools-fee-markets';
import { bcModule04NakamotoSelfish } from './04-nakamoto-pow-security-selfish-mining';
import { bcModule05PosFinality } from './05-proof-of-stake-economic-finality-restaking';
import { bcModule06ContractVmsGas } from './06-smart-contract-vms-evm-svm-move-gas';
import { bcModule07RollupsDas } from './07-layer2-rollups-validity-proofs-das';
import { bcModule08BridgesLightClients } from './08-light-clients-cross-chain-bridges-intents';
import { bcModule09MevPbsEconomics } from './09-mev-pbs-lvr-protocol-economics';
import { bcModule10SecurityNodeOps } from './10-contract-security-formal-node-ops';

export const blockchainSystemsSubject: Subject = {
  id: 'blockchain-systems',
  title: 'Blockchain Systems',
  shortTitle: 'Blockchains',
  description:
    'Complete 10-chapter Blockchain Systems course: Ledger Foundations, Merkle Proofs & Verkle State (hash pointers, SPV Merkle proofs, Ethereum MPT, Solana AccountsDB, Verkle Trees & EIP-7864 unified binary tries), UTXO, Account & Resource State Machines (Bitcoin Script, SegWit, Taproot, MAST, EUTXO, account nonces, Move linear resources & Sui owned objects), P2P Discovery, Gossip, Mempools & Fee Markets (Kademlia DHT, discv5, libp2p GossipSub, Sybil/Eclipse defenses, RBF/CPFP/cluster mempool, EIP-1559/4844 fee markets & BIP-152 Compact Blocks), Nakamoto PoW Security & Selfish Mining (Hashcash PoW, Garay-Kiayias-Leonard backbone bounds, double-spend Markov chains, Eyal-Sirer selfish mining, GHOST/BlockDAG & Stratum v2), Proof-of-Stake, Finality & Restaking (Nothing-at-Stake, Weak Subjectivity, Casper FFG, Ethereum Gasper, CometBFT/Mysticeti DAG-BFT, slashing, EigenLayer restaking & 3SF), Smart Contract VMs (EVM opcodes & EIP-2929 gas metering, Solana Sealevel SVM & eBPF, Move resources, Block-STM & EIP-4337/7702 Account Abstraction), Layer 2 Rollups, Validity Proofs & Data Availability (Lightning HTLCs, Optimistic Rollups with bisection & BoLD, ZK-Rollups, zkEVMs, SP1/RISC Zero zkVMs, KZG erasure coding, EIP-4844 blobs, PeerDAS, Celestia & EigenDA), Light Clients, Cross-Chain Bridges & Intents (SPV, Altair BLS sync committees, ZK light clients, Cosmos IBC, ERC-7683 intents & Ronin/Wormhole/Nomad postmortems), MEV, PBS, LVR & Protocol Economics (Flash Boys 2.0, AMM math, sandwich attacks, LVR, MEV-Boost/ePBS, OFAs, FOCIL, encrypted mempools, CoW Swap batch auctions & Uniswap v4 hooks), and Smart Contract Security, Formal Methods & Node Ops (reentrancy & CEI, oracle manipulation, ERC-4626 inflation, EIP-1967 proxies, Foundry invariant fuzzing, Certora/Halmos SMT proofs, Erigon/Reth flat-KV, Snap Sync, state expiry & reorg-safe indexers).',
  status: 'active',
  modules: [
    { ...bcModule01LedgerMerkle, number: 1 },
    { ...bcModule02UtxoAccountMove, number: 2 },
    { ...bcModule03P2pMempoolsFees, number: 3 },
    { ...bcModule04NakamotoSelfish, number: 4 },
    { ...bcModule05PosFinality, number: 5 },
    { ...bcModule06ContractVmsGas, number: 6 },
    { ...bcModule07RollupsDas, number: 7 },
    { ...bcModule08BridgesLightClients, number: 8 },
    { ...bcModule09MevPbsEconomics, number: 9 },
    { ...bcModule10SecurityNodeOps, number: 10 },
  ],
};
