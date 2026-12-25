import type { Module } from '@/types/content';
import { browserOriginIsolationTopic } from './browserOriginIsolation';
import { xssCspAndCsrfTopic } from './xssCspAndCsrf';
import { injectionSsrfAndSmugglingTopic } from './injectionSsrfAndSmuggling';

export const secModule05WebAppSec: Module = {
  id: 'sec-05-web-app-sec',
  number: 5,
  title: 'Web & Application Security',
  subtitle:
    'Browser Origin Isolation (SOP, CORS preflight & credential pitfalls, HttpOnly/Secure/SameSite/__Host- cookies), XSS sink defense (DOMPurify, Trusted Types, Strict Nonce CSP), CSRF (Synchronizer Tokens & Sec-Fetch-Site), AST-safe SQL & Log4Shell (CVE-2021-44228), Capital One SSRF (IMDSv1 to IMDSv2), and HTTP Request Smuggling (CL.TE / TE.CL / H2.1 desync).',
  prerequisites:
    'Chapters 1–3 (sec-01-threat-modeling, sec-02-identity-authentication, sec-03-access-control) and Computer Networks (HTTP/1.1, HTTP/2, TLS).',
  status: 'ready',
  topics: [
    browserOriginIsolationTopic,
    xssCspAndCsrfTopic,
    injectionSsrfAndSmugglingTopic,
  ],
};
