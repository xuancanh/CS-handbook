import type { Module } from '@/types/content';
import { permissionsAndHardwareKeysTopic } from './permissionsAndHardwareKeys';
import { ipcExtensionsAndDeepLinksTopic } from './ipcExtensionsAndDeepLinks';

export const mobModule02SecurityTeeIpc: Module = {
  id: '02-mobile-security-keychain-keystore-ipc',
  number: 2,
  title: 'Mobile Security, Keystore TEE & IPC',
  subtitle:
    'Runtime permissions and system pickers, Secure Enclave / Keychain & Android Keystore TEE/StrongBox, envelope encryption, cryptographically bound biometrics, Binder IPC & Intent hijacking, App Extensions, and Universal/App Links.',
  prerequisites:
    'Chapter 1 (mobile process sandboxing, UID isolation, and lifecycle state transitions).',
  status: 'ready',
  topics: [
    permissionsAndHardwareKeysTopic,
    ipcExtensionsAndDeepLinksTopic,
  ],
};
