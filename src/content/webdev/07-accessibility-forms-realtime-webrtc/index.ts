import type { Module } from '@/types/content';
import { a11yFormsAndResilientUploadsTopic } from './a11yFormsAndResilientUploads';
import { realtimeWebTransportAndWebrtcTopic } from './realtimeWebTransportAndWebrtc';

export const webdevModule07A11yRealtime: Module = {
  id: 'webdev-07-a11y-realtime',
  number: 8,
  title: 'Accessibility (WCAG 2.2 AA), Resilient Forms, Chunked Uploads & Real-Time Transport',
  subtitle:
    'Accessibility Tree (AOM), POUR principles & 4.5:1 contrast math, roving tabindex, <dialog> + inert focus traps, polite aria-live streaming for AI UIs, idempotent forms & tus/S3 chunked uploads with SHA-256 verification; plus Polling, HTTP/2/3 SSE (Last-Event-ID), WebSockets (RFC 6455), WebRTC (ICE/STUN/TURN, DTLS-SRTP), WebTransport, and Staff edge fan-out sizing & backpressure.',
  prerequisites:
    'Chapters 6–7 (webdev-03-caching-ssr, webdev-04-workers-sec): HTTP Caching & SSR Hydration; Web Workers, Client Storage & Browser Security.',
  status: 'ready',
  topics: [a11yFormsAndResilientUploadsTopic, realtimeWebTransportAndWebrtcTopic],
};
