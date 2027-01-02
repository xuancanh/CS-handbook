import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MathFormula,
} from '@/primitives';
import { SurvivalForecastGlmLab } from './labs/SurvivalForecastGlmLab';

function StlAndHierarchySvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="STL decomposition into Trend, Seasonality, and Remainder alongside hierarchical forecasting tree reconciliation"
    >
      {/* Left: STL */}
      <rect x="14" y="10" width="386" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="207" y="32" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        A. STL Decomposition: Y_t = T_t + S_t + R_t
      </text>

      <text x="32" y="60" fontSize="9.2" fontWeight="700" fill="var(--text)">Trend T_t</text>
      <path d="M 105 62 Q 210 56 375 44" fill="none" stroke="var(--accent)" strokeWidth="2.2" />

      <text x="32" y="100" fontSize="9.2" fontWeight="700" fill="var(--teal)">Seasonal S_t</text>
      <path d="M 105 100 L 130 85 L 155 112 L 180 85 L 205 112 L 230 85 L 255 112 L 280 85 L 305 112 L 330 85 L 355 112 L 375 95" fill="none" stroke="var(--teal)" strokeWidth="2" />

      <text x="32" y="142" fontSize="9.2" fontWeight="700" fill="var(--warn)">Holiday X_t</text>
      <path d="M 105 144 L 245 144 L 255 122 L 265 144 L 375 144" fill="none" stroke="var(--warn)" strokeWidth="2" />

      <text x="32" y="180" fontSize="9.2" fontWeight="700" fill="var(--text-muted)">Remainder R_t</text>
      <path d="M 105 180 L 140 174 L 175 186 L 210 177 L 250 183 L 290 175 L 330 185 L 375 178" fill="none" stroke="var(--text-muted)" strokeWidth="1.6" />

      {/* Right: Hierarchy */}
      <rect x="420" y="10" width="386" height="198" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="613" y="32" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        B. Hierarchical Coherent Reconciliation
      </text>

      <rect x="528" y="48" width="170" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="613" y="64" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent)">
        Total Base: 130
      </text>
      <text x="613" y="78" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        Reconciled: 125
      </text>

      <line x1="570" y1="84" x2="515" y2="114" stroke="var(--text-secondary)" strokeWidth="1.5" />
      <line x1="656" y1="84" x2="710" y2="114" stroke="var(--text-secondary)" strokeWidth="1.5" />

      <rect x="438" y="114" width="154" height="38" rx="6" fill="var(--bg-elevated)" stroke="var(--teal)" />
      <text x="515" y="131" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--teal)">
        North Base: 70
      </text>
      <text x="515" y="145" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        Reconciled: 75
      </text>

      <rect x="634" y="114" width="154" height="38" rx="6" fill="var(--bg-elevated)" stroke="var(--teal)" />
      <text x="711" y="131" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--teal)">
        South Base: 45
      </text>
      <text x="711" y="145" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        Reconciled: 50
      </text>

      <text x="613" y="176" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--danger)">
        Raw mismatch: 130 &ne; 70 + 45 = 115 (gap = +15)
      </text>
      <text x="613" y="193" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        OLS / MinT projects onto S: 125 = 75 + 50!
      </text>
    </svg>
  );
}

export const businessForecastingTopic: Topic = {
  id: 'business-time-series-forecasting',
  number: '4.3',
  title: 'Business Time-Series: STL, ARIMA, Holidays & Reconciliation',
  summary:
    'STL decomposition, seasonal ARIMA with holiday regressors, rolling-origin cross-validation, and hierarchical MinT forecast reconciliation plus the interactive lab.',
  status: 'ready',
  sections: [
    {
      id: 'stl-arima-holidays',
      number: '4.3.1',
      title: 'STL Decomposition, ARIMA & Holiday Effects',
      depth: 'concept',
      summary:
        'Why random k-fold CV leaks future data in time series, decomposing Trend/Seasonality/Holidays, and a worked seasonal AR(1) calculation.',
      terms: ['STL Decomposition', 'ARIMA(p,d,q)', 'Exogenous Regressors', 'Rolling-Origin CV', 'Stationarity'],
      slides: [
        {
          id: 'forecasting-vocab-primer',
          title: 'Why Business Forecasting Fails With Standard ML Tabular Splits',
          subtitle: 'STL, ARIMA, holiday regressors, and rolling-origin validation defined cleanly',
          tag: 'Motivation & Vocab',
          fragments: 2,
          takeaway:
            'Never shuffle time series into random k-fold CV; always decompose seasonality/holidays and evaluate via rolling-origin backtests.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-banner lab-banner--danger">
                <span style={{ fontSize: '0.86rem' }}>
                  <strong>Motivating Failure:</strong> A demand forecaster scores 98% accuracy on
                  random 5-fold cross-validation—then crashes by 35% in production! Random shuffling let
                  Tuesday and Thursday predict Wednesday (future leakage), while Black Friday broke a
                  smooth trend model.
                </span>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-3">
                  <div className="panel-box">
                    <div className="panel-box-title">STL Decomposition</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>Seasonal and Trend decomposition using Loess</strong> (Cleveland et al.):
                      splits series <MathFormula tex="Y_t = T_t + S_t + R_t" /> (or multiplicative log
                      form) cleanly handling changing seasonal amplitudes and outlier robustness.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">SARIMAX(p,d,q)(P,D,Q)_s + X</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>AR(<MathFormula tex="p" />):</strong> lags of series.{' '}
                      <strong>I(<MathFormula tex="d" />):</strong> differencing{' '}
                      <MathFormula tex="Y_t - Y_{t-1}" /> for stationarity.{' '}
                      <strong>MA(<MathFormula tex="q" />):</strong> lags of shocks.{' '}
                      <strong>X:</strong> exogenous holiday/promo indicators!
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Rolling-Origin CV</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Time-respecting evaluation: train on <MathFormula tex="1..t" />, forecast{' '}
                      <MathFormula tex="t+1..t+H" />; then slide cutoff <MathFormula tex="t" /> forward
                      and average forecast errors (MAPE, sMAPE, or WAPE / Pinball loss).
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="production" title="Fixed vs. Moving Holidays">
                  Retail &amp; ride-share demand shifts dramatically on Easter, Lunar New Year, or
                  Thanksgiving—which fall on <em>different calendar dates</em> every year! Weekly/day-of-year
                  Fourier terms miss moving holidays completely; model them via explicit binary +
                  lead/lag window indicators (<code>is_black_friday_minus1..plus2</code>).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why <strong>multiplicative decomposition</strong> (taking{' '}
                <MathFormula tex="\ln Y_t" /> before STL or fitting exponential ETS) matters for growing
                businesses: if revenue doubles over 2 years, the December holiday spike usually{' '}
                <em>doubles</em> in dollars too—not stay fixed at +$10,000!
              </p>
            </>
          ),
        },
        {
          id: 'stl-worked-forecast',
          title: 'Worked Example: Seasonal Differencing + AR(1) + Holiday Forecast',
          subtitle: 'Forecasting next Monday’s orders by hand with weekly seasonality and promo dummy',
          tag: 'Worked Math',
          fragments: 2,
          takeaway:
            'Seasonal differencing (Y_t - Y_{t-7}) strips day-of-week cycles cleanly before fitting AR dynamics and holiday uplifts.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">
                  Model: (Y_t - Y_{'{t-7}'}) = 0.6 · (Y_{'{t-1}'} - Y_{'{t-8}'}) + 50·Holiday_t + ε_t
                </div>
                <div className="kv-list">
                  <div className="kv-row">
                    <span>Last Monday (t - 7): Y_{'{t-7}'} = 200 orders (normal day)</span>
                    <span className="mono">Baseline same-weekday anchor = 200</span>
                  </div>
                  <div className="kv-row">
                    <span>Yesterday Sunday (t - 1) = 190 orders; prior Sunday (t - 8) = 170 orders:</span>
                    <span className="mono">Recent YoW momentum: 190 - 170 = +20 orders</span>
                  </div>
                  <Fragment index={1}>
                    <div className="kv-row">
                      <span>AR(1) persistence on recent momentum (0.6 × 20):</span>
                      <span className="mono">+12 orders above last Monday</span>
                    </div>
                  </Fragment>
                  <Fragment index={2}>
                    <div className="kv-row">
                      <span>Next Monday IS a holiday (Holiday_t = 1 &rarr; +50):</span>
                      <span className="mono" style={{ color: 'var(--ok)', fontWeight: 700 }}>
                        Forecast Y_t = 200 + 12 + 50 = 262 orders!
                      </span>
                    </div>
                  </Fragment>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the intuition of that tiny equation: <MathFormula tex="Y_{t-7} = 200" />{' '}
                anchors Monday to last Monday&apos;s day-of-week baseline. Because yesterday (Sunday) ran
                +20 orders hotter than the prior Sunday, the AR(1) term carries{' '}
                <MathFormula tex="0.6 \times 20 = +12" /> of that short-term trend momentum into today,
                and the holiday regressor adds <code>+50</code>.
              </p>
            </>
          ),
        },
        {
          id: 'forecast-check-slide',
          title: 'Retrieval Check: Time-Series Validation & Moving Holidays',
          subtitle: 'Preventing leakage and modeling shifting holiday calendars',
          tag: 'Retrieval Check',
          takeaway:
            'Always evaluate forecasts with rolling-origin splits matching true production lead times.',
          visual: (
            <CheckQuestion
              prompt="You build a daily order forecasting model with 7-day lag features and evaluate it using scikit-learn's standard 5-fold KFold(shuffle=True) cross-validation. Your validation MAPE is 2.1%, yet in production 14-day-ahead MAPE is 19%. Why?"
              options={[
                { id: 'a', label: 'ARIMA models require d >= 3 differencing' },
                { id: 'b', label: 'STL decomposition always underfits weekly seasonality' },
                {
                  id: 'c',
                  label: 'KFold(shuffle=True) leaks future observations around each held-out day and fails to test multi-step 14-day recursive error accumulation—use rolling-origin CV instead',
                },
                { id: 'd', label: 'Holiday dummies cannot be used inside cross-validation' },
              ]}
              correctId="c"
              explanation="Random KFold(shuffle=True) lets future days sit in the training set next to held-out days (temporal leakage) and evaluates 1-day interpolation rather than 14-day forecasting. Rolling-origin cross-validation (expanding or sliding window predicting t+1..t+14 strictly out-of-time) gives an honest production estimate."
            />
          ),
          notes: (
            <>
              <p>
                Another subtle leakage trap: computing global standardization scalers or STL trend
                smoothers over the <em>entire</em> 3-year series before splitting into train and test!
                Always fit STL, scalers, and lag encoders strictly inside each rolling training fold.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'hierarchical-reconciliation',
      number: '4.3.2',
      title: 'Hierarchical Forecasting & Coherent Reconciliation',
      depth: 'sota',
      summary:
        'Why independent top-level and regional forecasts contradict, Bottom-Up vs. MinT optimal reconciliation, Python statsforecast, and the interactive lab.',
      terms: ['Coherent Forecasts', 'Summing Matrix S', 'Bottom-Up', 'MinT Reconciliation', 'WLS / OLS Reconciliation'],
      slides: [
        {
          id: 'hierarchy-svg-and-theory',
          title: 'Making Finance & Regional Forecasts Agree: Coherent Reconciliation',
          subtitle: 'Summing matrix S and Wickramasuriya et al. MinT (Minimum Trace) projection',
          tag: 'Visual & Theory',
          fragments: 2,
          takeaway:
            'MinT projects base forecasts across ALL levels onto the coherent subspace so Total == North + South while minimizing total trace error variance.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <StlAndHierarchySvg />

              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">The Reconciliation Equation (Hyndman &amp; Wickramasuriya)</div>
                  <MathFormula
                    tex={String.raw`\tilde{y} = S\,(S^\top W^{-1} S)^{-1} S^\top W^{-1} \hat{y}, \quad S = \begin{bmatrix} 1 & 1 \\ 1 & 0 \\ 0 & 1 \end{bmatrix}`}
                    display
                  />
                  <p style={{ margin: '0.25rem 0 0', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Here <MathFormula tex="\hat{y} = [\hat{y}_{\text{Total}}, \hat{y}_{\text{North}}, \hat{y}_{\text{South}}]^\top" />{' '}
                    are independent base forecasts, <MathFormula tex="S" /> maps bottom regions to all
                    nodes, and <MathFormula tex="W" /> is the base forecast error covariance! Setting{' '}
                    <MathFormula tex="W = I" /> gives <strong>OLS reconciliation</strong>; using
                    shrinkage covariance <MathFormula tex="\hat{W}_h" /> gives{' '}
                    <strong>MinT (Minimum Trace)</strong>—provably optimal unbiased reconciliation.
                  </p>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="lab-banner lab-banner--ok">
                  <span style={{ fontSize: '0.83rem' }}>
                    <strong>Worked Check on Panel B:</strong> Base forecasts{' '}
                    <MathFormula tex="\hat{y} = [130, 70, 45]^\top" /> have gap{' '}
                    <MathFormula tex="130 - 115 = +15" />. Under OLS (<MathFormula tex="W=I" />), the
                    projection adjusts each of the 3 nodes equally by <MathFormula tex="15 / 3 = 5" />:{' '}
                    <code>Total = 125</code>, <code>North = 75</code>, <code>South = 50</code> (
                    <MathFormula tex="75 + 50 = 125" />!).
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                In real companies, Finance forecasts company-wide revenue (clean macro signal, low
                noise), while Supply Chain forecasts individual warehouse SKUs (noisy, zero-inflated,
                but captures local promotions). If you pick pure <strong>Bottom-Up</strong>, summing
                10,000 noisy SKU models ruins the top-line budget. If you pick pure{' '}
                <strong>Top-Down</strong>, regional nuances vanish.
              </p>
              <p>
                <strong>MinT reconciliation</strong> takes the best of both worlds—preserving the
                high-SNR top forecast while nudging noisy bottom nodes (weighted inversely by their
                historical residual variance <MathFormula tex="W^{-1}" />) so every table across
                Finance and Operations sums identically!
              </p>
            </>
          ),
        },
        {
          id: 'forecast-python-sota',
          title: 'Production Python Reconciliation & 2024–2026 Probabilistic Forecasting',
          subtitle: 'HierarchicalForecast / Nixtla pipeline and conformal prediction intervals',
          tag: 'Code & SOTA',
          takeaway:
            'Modern forecasting stacks pair conformal / quantile reconciliation with intermittent-demand and foundation forecasters.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CodeWalkthrough
                title="STL + SARIMAX Base Forecasts + MinT Reconciliation"
                filename="hierarchical_mint.py"
                language="python"
                code={`import numpy as np

def mint_reconcile(y_hat, S, W_inv=None):
    """Project incoherent base forecasts y_hat onto coherent column space of S."""
    if W_inv is None:
        W_inv = np.eye(len(y_hat))  # OLS fallback
    G = np.linalg.inv(S.T @ W_inv @ S) @ (S.T @ W_inv)
    return S @ (G @ y_hat)

S = np.array([[1, 1], [1, 0], [0, 1]])
y_hat = np.array([130.0, 70.0, 45.0])
y_rec = mint_reconcile(y_hat, S)  # -> [125.0, 75.0, 50.0]`}
                steps={[
                  {
                    title: 'Build MinT projection matrix G',
                    lines: [3, 8],
                    tag: 'Linear Algebra',
                    explanation:
                      'Computes P = S (S^T W^-1 S)^-1 S^T W^-1, guaranteeing S @ bottom_reconciled holds with zero rounding discrepancies.',
                  },
                  {
                    title: 'Verify exact coherence',
                    lines: [10, 12],
                    tag: 'Coherence',
                    explanation:
                      'Turns [130, 70, 45] into [125, 75, 50] where North + South = 125 exactly.',
                  },
                ]}
              />

              <Callout kind="research" title="2024–2026 SOTA: Probabilistic Reconciliation &amp; Zero-Shot Time-Series Models">
                Beyond point means, modern systems (Nixtla <code>HierarchicalForecast</code>, GluonTS,
                Chronos/TimesFM hybrids) calibrate <strong>probabilistic quantile forecasts</strong>{' '}
                (P10/P50/P90) via <strong>Conformal Prediction</strong> on rolling residuals and sample
                coherent joint trajectories (MinT-Sample) so inventory safety stocks at P90 remain
                consistent across warehouses and total regional hubs.
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Keep in mind one subtle note on quantiles: unlike expectations (means),{' '}
                <strong>P90 quantiles do NOT sum linearly</strong> (<MathFormula tex="Q_{0.9}(A+B) \neq Q_{0.9}(A) + Q_{0.9}(B)" />{' '}
                due to diversification across imperfectly correlated regions!). That is why probabilistic
                reconciliation draws joint coherent Monte Carlo sample paths rather than forcing P90s to
                sum to P90.
              </p>
            </>
          ),
        },
        {
          id: 'ch4-lab-and-check',
          title: 'Interactive Lab & Synthesis Check',
          subtitle: 'Explore GLM dispersion, Kaplan–Meier censoring, and MinT reconciliation live',
          tag: 'Hands-On Lab',
          takeaway:
            'Test all three Chapter 4 engines in the interactive lab and verify your hierarchical reconciliation intuition.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <SurvivalForecastGlmLab />
              <CheckQuestion
                prompt="A retail company forecasts Total National Demand = 500, East = 280, West = 190 (sum = 470, gap = +30). Historical backtests show National Total forecast errors have 10x smaller variance than noisy East/West regional models. Which reconciliation approach gives the most accurate coherent numbers?"
                options={[
                  {
                    id: 'a',
                    label: 'Bottom-Up (force National Total down to 470)',
                  },
                  {
                    id: 'b',
                    label: 'Leave Total at 500 and East+West at 470 so each team keeps its preferred number',
                  },
                  {
                    id: 'c',
                    label: 'Randomly multiply East and West by 2.0',
                  },
                  {
                    id: 'd',
                    label: 'MinT / WLS reconciliation weighted by inverse error variance (keeps Total close to the low-variance 500 while absorbing most of the +30 adjustment into noisy East & West)',
                  },
                ]}
                correctId="d"
                explanation="Bottom-Up (A) throws away the 10x more accurate National Total forecast! Leaving them unreconciled (B) causes Finance and Supply Chain plans to contradict. MinT weighted by W^-1 (inverse error covariance) automatically places small adjustments on low-variance nodes (Total) and larger adjustments on high-variance nodes (East/West) while guaranteeing Total = East + West."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Congratulations on finishing Chapters 1–4! Across these four chapters you built the core
                empirical toolkit of Staff-level Data Science: framing ambiguous business problems into
                unguardable OECs, diagnosing missingness and selection bias, avoiding EDA paradoxes,
                sizing and running always-valid/Delta/Bayesian experiments, and fitting explanatory
                GLMs, survival curves, and coherent hierarchical forecasts.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
