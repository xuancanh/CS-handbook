import type { Subject } from '@/types/content';
import { cryptoModule01Foundations } from './01-foundations-security-definitions';
import { cryptoModule02HashesAead } from './02-hashes-macs-aead-kdfs';
import { cryptoModule03PublicKeyEcc } from './03-public-key-dh-elliptic-curves';
import { cryptoModule04SignaturesPki } from './04-signatures-pki-transparency';
import { cryptoModule05ProtocolsMessaging } from './05-protocols-tls-noise-messaging';
import { cryptoModule06PostQuantum } from './06-post-quantum-cryptography';
import { cryptoModule09ZkpSnarksZkvms } from './09-zero-knowledge-proofs-snarks-zkvms';
import { cryptoModule10MpcThresholdPsiPirOram } from './10-mpc-threshold-psi-pir-oram';
import { cryptoModule07ZkpMpcFhe } from './07-zero-knowledge-mpc-fhe';
import { cryptoModule08SideChannelsKms } from './08-implementation-side-channels-kms';

export const cryptographySubject: Subject = {
  id: 'cryptography',
  title: 'Cryptography',
  shortTitle: 'Cryptography',
  description:
    'From Shannon perfect secrecy and IND-CCA AEAD through Curve25519, Ed25519, TLS 1.3, Signal Double Ratchet, NIST post-quantum lattices (FIPS 203/204/205), bilinear pairings, zk-SNARKs/STARKs & RISC-V zkVMs, MPC/threshold signatures/PSI/PIR/ORAM, RLWE/TFHE Fully Homomorphic Encryption, and constant-time KMS/HSM engineering.',
  status: 'active',
  modules: [
    cryptoModule01Foundations,
    cryptoModule02HashesAead,
    cryptoModule03PublicKeyEcc,
    cryptoModule04SignaturesPki,
    cryptoModule05ProtocolsMessaging,
    cryptoModule06PostQuantum,
    cryptoModule09ZkpSnarksZkvms,
    cryptoModule10MpcThresholdPsiPirOram,
    cryptoModule07ZkpMpcFhe,
    cryptoModule08SideChannelsKms,
  ],
};
