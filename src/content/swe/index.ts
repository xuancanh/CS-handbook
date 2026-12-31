import type { Subject } from '@/types/content';
import { sweModule01RequirementsRfcs } from './01-requirements-rfcs-adrs';
import { sweModule02ModularityArch } from './02-modularity-parnas-evolutionary-arch';
import { sweModule03EvolvableApis } from './03-evolvable-apis-versioning-hyrum';
import { sweModule04EstimationPlanning } from './04-estimation-brooks-risk-planning';
import { sweModule05ReviewTrunkFlags } from './05-code-review-trunk-feature-flags';
import { sweModule06TechDebtStrangler } from './06-tech-debt-legacy-strangler-fig';
import { sweModule07SloIcsPostmortem } from './07-slos-error-budgets-ics-postmortems';
import { sweModule08OrgScalingStaff } from './08-org-scaling-team-topologies-staff';
import { sweModule09DevExAiSdlc } from './09-dora-space-devex-ai-sdlc';

export const softwareEngineeringSubject: Subject = {
  id: 'software-engineering',
  title: 'Software Engineering',
  shortTitle: 'Software Eng',
  description:
    "Complete 9-chapter Software Engineering course: Requirements Engineering, Invariant Specs, RFCs & ADRs, Parnas Modularity, Connascence & Evolutionary Fitness Functions, Evolvable APIs, Protobuf/OpenAPI Compatibility, Expand–Contract & Hyrum's Law, Software Estimation, Brooks's Law, Little's Law & Monte Carlo Forecasting, Code Review Ergonomics, Trunk-Based Development & Feature Flag Lifecycles, Technical Debt Economics, Characterization Tests, Strangler Fig & AST Codemods, SLOs, Multi-Window Burn-Rate Alerts, Incident Command (ICS) & Blameless Postmortems, Socio-Technical Org Scaling, Team Topologies, Cognitive Load & Staff+ Leadership, and 2024–2026 Engineering Telemetry (DORA/SPACE/DevEx) & AI-Assisted SDLC Governance.",
  status: 'active',
  modules: [
    { ...sweModule01RequirementsRfcs, number: 1 },
    { ...sweModule02ModularityArch, number: 2 },
    { ...sweModule03EvolvableApis, number: 3 },
    { ...sweModule04EstimationPlanning, number: 4 },
    { ...sweModule05ReviewTrunkFlags, number: 5 },
    { ...sweModule06TechDebtStrangler, number: 6 },
    { ...sweModule07SloIcsPostmortem, number: 7 },
    { ...sweModule08OrgScalingStaff, number: 8 },
    { ...sweModule09DevExAiSdlc, number: 9 },
  ],
};
