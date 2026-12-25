import type { Module } from '@/types/content';
import { passwordMfaAndWebAuthnTopic } from './passwordMfaAndWebAuthn';
import { oauthPkceAndOidcTopic } from './oauthPkceAndOidc';
import { jwtAndSpiffeIdentityTopic } from './jwtAndSpiffeIdentity';

export const secModule02IdentityAuth: Module = {
  id: 'sec-02-identity-authentication',
  number: 2,
  title: 'Identity, Authentication, OAuth 2.1 & WebAuthn / Passkeys',
  subtitle:
    'From password credential stuffing and SIM-swap / Evilginx Adversary-in-the-Middle (AiTM) phishing to origin-bound FIDO2 / WebAuthn Passkeys, OAuth 2.1 + PKCE (RFC 7636) vs. OpenID Connect (OIDC), hardened JWT verification, and SPIFFE / SPIRE cryptographic workload identity.',
  prerequisites:
    'Chapter 1 (sec-01-threat-modeling: trust boundaries, Confused Deputy, Zero Trust) and Cryptography foundations (hashes, HMAC, Ed25519/ECDSA).',
  status: 'ready',
  topics: [
    passwordMfaAndWebAuthnTopic,
    oauthPkceAndOidcTopic,
    jwtAndSpiffeIdentityTopic,
  ],
};
