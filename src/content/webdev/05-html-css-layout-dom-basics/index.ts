import type { Module } from '@/types/content';
import { documentHtmlAndCssCascadeTopic } from './documentHtmlAndCssCascade';
import { layoutEnginesAndDomEventsTopic } from './layoutEnginesAndDomEvents';

export const webdevModule05HtmlCssDom: Module = {
  id: 'webdev-05-html-css-dom',
  number: 1,
  title: 'Web Foundations: Semantic HTML, CSS Cascade/Box/Layout Engines & DOM Events',
  subtitle:
    'From URL/HTTP document contracts and Semantic HTML5 landmarks to CSS Cascade (@layer & specificity tuples), Box Model / BFC / Stacking Contexts, 1D Flexbox & 2D CSS Grid / @container / :has(), and 3-phase DOM Event Delegation.',
  prerequisites:
    'None — starts from URLs, HTTP document headers, and HTML5/CSS fundamentals.',
  status: 'ready',
  topics: [documentHtmlAndCssCascadeTopic, layoutEnginesAndDomEventsTopic],
};
