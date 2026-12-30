import type { Subject } from '@/types/content';
import { cryptoModule01Foundations } from './01-foundations-security-definitions';
import { cryptoModule11BlockModesXtsMisuseAead } from './11-block-modes-stream-xts-misuse-aead';
import { cryptoModule02HashesAead } from './02-hashes-macs-aead-kdfs';
import { cryptoModule03PublicKeyEcc } from './03-public-key-dh-elliptic-curves';
import { cryptoModule04SignaturesPki } from './04-signatures-pki-transparency';
import { cryptoModule05ProtocolsMessaging } from './05-protocols-tls-noise-messaging';
import { cryptoModule12PakeHpkeFormal } from './12-pake-hpke-metadata-formal-protocols';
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
    'A 12-chapter staff-level cryptography sequence: Shannon secrecy and IND-CPA/CCA2 games, block modes (ECB/CBC/CTR), ChaCha20 ARX, AES-XTS, HCTR2 & misuse-resistant AEAD (GCM-SIV/AEGIS/Ascon), hashes/MACs/HKDF/Argon2id, Curve25519, Ed25519/PKI/CT, TLS 1.3/Noise/Signal Double Ratchet, OPAQUE (RFC 9807), HPKE (RFC 9180), OHTTP/Mixnets & ProVerif/Tamarin formal verification, NIST post-quantum lattices (FIPS 203/204/205), zk-SNARKs/STARKs & zkVMs, MPC/threshold/PSI/PIR/ORAM, RLWE/TFHE Fully Homomorphic Encryption, and constant-time KMS/HSM engineering.',
  status: 'active',
  modules: [
    cryptoModule01Foundations,
    cryptoModule11BlockModesXtsMisuseAead,
    cryptoModule02HashesAead,
    cryptoModule03PublicKeyEcc,
    cryptoModule04SignaturesPki,
    cryptoModule05ProtocolsMessaging,
    cryptoModule12PakeHpkeFormal,
    cryptoModule06PostQuantum,
    cryptoModule09ZkpSnarksZkvms,
    cryptoModule10MpcThresholdPsiPirOram,
    cryptoModule07ZkpMpcFhe,
    cryptoModule08SideChannelsKms,
  ],
};
