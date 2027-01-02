import type { Subject } from '@/types/content';
import { dsModule01ProblemOecQuality } from './01-problem-framing-oec-data-quality';
import { dsModule02SamplingEdaBootstrap } from './02-sampling-eda-nonparametric-inference';
import { dsModule03HypothesisRatioSequential } from './03-hypothesis-testing-ratio-power-sequential';
import { dsModule04GlmsSurvivalForecasting } from './04-explanatory-glms-survival-forecasting';
import { dsModule05CausalDagsQuasiExp } from './05-causal-inference-dags-quasi-experiments';
import { dsModule06ExpPlatformsCuped } from './06-experimentation-platforms-cuped-spillover';
import { dsModule07UpliftCatePolicies } from './07-heterogeneous-effects-uplift-policies';
import { dsModule08ReproducibleAiEvalsMemos } from './08-reproducible-workflows-ai-evals-memos';

export const dataScienceSubject: Subject = {
  id: 'data-science',
  title: 'Data Science',
  shortTitle: 'Data Science',
  description:
    'Complete 8-chapter Data Science course: Problem Framing, OEC & Data Quality (guardrail metrics, Goodhart traps, MCAR/MAR/MNAR missingness & survivorship bias), Sampling, EDA Traps & Nonparametric Inference (reservoir sampling, Simpson/Berkson paradoxes, bootstrap & permutation tests), Hypothesis Testing, Ratio Metrics & Sequential Inference (Type S/M errors, Delta Method, FDR, mSPRT & Bayesian A/B), Explanatory Modeling, GLMs, Survival & Forecasting (Poisson/Gamma GLMs, Kaplan-Meier, Cox PH, STL/ARIMA & reconciliation), Causal Inference, DAGs & Quasi-Experiments (Potential Outcomes, backdoor/collider bias, IPW/AIPW, staggered DID, Synthetic Control, RDD & IV), Experimentation Platforms, CUPED & Network Spillover (hash bucketing, SRM forensics, CUPED/CUPAC, switchbacks & cluster randomization), Heterogeneous Effects, Uplift & Policy Optimization (CATE, S/T/X/R-learners, Causal Forests & Qini/AUUC), and Reproducible Workflows, AI Evals & Decision Memos (Quarto pipelines, inter-rater kappa, LLM-judge calibration & Staff decision memos).',
  status: 'active',
  modules: [
    { ...dsModule01ProblemOecQuality, number: 1 },
    { ...dsModule02SamplingEdaBootstrap, number: 2 },
    { ...dsModule03HypothesisRatioSequential, number: 3 },
    { ...dsModule04GlmsSurvivalForecasting, number: 4 },
    { ...dsModule05CausalDagsQuasiExp, number: 5 },
    { ...dsModule06ExpPlatformsCuped, number: 6 },
    { ...dsModule07UpliftCatePolicies, number: 7 },
    { ...dsModule08ReproducibleAiEvalsMemos, number: 8 },
  ],
};
