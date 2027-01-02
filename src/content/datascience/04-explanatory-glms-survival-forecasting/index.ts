import type { Module } from '@/types/content';
import { explanatoryGlmsTopic } from './explanationVsPredictionAndGlms';
import { survivalAnalysisTopic } from './survivalAnalysisAndChurn';
import { businessForecastingTopic } from './businessTimeSeriesForecasting';

export const dsModule04GlmsSurvivalForecasting: Module = {
  id: '04-explanatory-glms-survival-forecasting',
  number: 4,
  title: 'Explanatory Modeling, GLMs, Survival & Forecasting',
  subtitle:
    'Explanation vs. prediction, Generalized Linear Models (Poisson, Negative Binomial, Gamma, Tweedie), Kaplan–Meier & Cox Proportional Hazards survival curves with right censoring, and STL/ARIMA/MinT hierarchical forecasting.',
  prerequisites:
    'Chapter 3 (Hypothesis Testing, Delta Method & Sequential Inference).',
  status: 'ready',
  topics: [
    explanatoryGlmsTopic,
    survivalAnalysisTopic,
    businessForecastingTopic,
  ],
};
