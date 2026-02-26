import styles from "./page.module.css";
import ScoreGauge from "./components/SourceGauge";
import StepCard from "./components/StepCard";

const BREAKDOWN_ITEMS = [
  { label: "Emergency Funds", score: "0 / 20", pct: 0 },
  { label: "Liquidity", score: "11 / 20", pct: 55 },
  { label: "Investments", score: "20 / 20", pct: 100 },
  { label: "Health Insurance", score: "20 / 20", pct: 100 },
  { label: "Life Insurance", score: "7 / 20", pct: 35 },
  { label: "Savings", score: "16 / 20", pct: 80 },
];

export default function Home() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <img src="/logo.svg" alt="WealthUp" />
        <div className={styles.headerContent}>
          <div className={styles.headerText}>
            <h1 className={`${styles.greeting} font-inter`}>
              <span className="font-weight-400">Good Morning,</span>{" "}
              <span className="font-weight-700">Ankit!</span>
            </h1>
            <p className={`${styles.subGreeting} font-inter`}>
              At <span className="font-weight-700">28</span>, your income is
              strong, but your wealth efficiency is lagging.
            </p>
          </div>
          <button type="button" className={`${styles.verifiedBtn} font-inter`}>
            <img src="/verified.svg" alt="Verified" />
            Verified Analysis
          </button>
        </div>
      </header>

      <section className={styles.overview}>
        <ScoreGauge score={43} max={100} goodScore={70} betterThan={46} />
        <div className={styles.rightCard}>
          <div className={styles.financialSection}>
            <h2 className={styles.sectionTitle}>Financial independence age</h2>
            <div className={styles.trajectoryCardWrap}>
              <div className={styles.trajectoryRow}>
                <div className={styles.trajectoryCard}>
                  <span className={styles.trajectoryLabel}>Current Trajectory</span>
                  <span className={styles.trajectoryValue}>65</span>
                  <span className={styles.trajectorySub}>Based on current savings you have</span>
                </div>
                <div className={`${styles.trajectoryCard} ${styles.potentialCard}`}>
                  <span className={styles.trajectoryLabel}>Your Potential</span>
                  <span className={styles.trajectoryValue}>38</span>
                  <span className={styles.trajectorySub}>By following our personalized roadmap</span>
                </div>
              </div>
              <div className={styles.soonerBadge}>
                ✨ 27 years sooner !
              </div>
            </div>
          </div>
          <div className={styles.breakdownSection}>
            <h2 className={styles.sectionTitle}>Your score breakdown</h2>
            <div className={styles.breakdownGrid}>
              {BREAKDOWN_ITEMS.map((item) => (
                <div key={item.label} className={styles.breakdownItem}>
                  <div className={styles.breakdownHeader}>
                    <span className={styles.breakdownLabel}>{item.label}</span>
                    <span className={styles.breakdownScore}>{item.score}</span>
                  </div>
                  <div className={styles.breakdownBar}>
                    <div
                      className={styles.breakdownBarFill}
                      style={{ width: `${item.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.roadmap}>
        <h2 className={styles.roadmapTitle}>
          Your personalized roadmap to <span className="font-weight-700">70+ WealthUp</span> score
        </h2>
        <div className={styles.roadmapCards}>
          <div className={`${styles.stepCard} ${styles.active}`}>
            <span className={`${styles.stepLabel} ${styles.stepCritical}`}>
              Step 1: Critical
            </span>
            <h3 className={styles.stepTitle}>
              Build your safety net (Emergency fund)
            </h3>
            <p className={styles.stepDesc}>
              Ankit, avoid a potential 2-year setback. Build your emergency fund
              to be risk-free within the next 6 months.
            </p>
            <p className={styles.commitText}>
              I can commit to saving{" "}
              <span className={styles.amountHighlight}>₹500</span> monthly
            </p>
            <div className={styles.amountRow}>
              <button type="button" className={`${styles.amountBtn} ${styles.amountBtnActive}`}>
                ₹500
              </button>
              <button type="button" className={styles.amountBtn}>₹1,000</button>
              <button type="button" className={styles.amountBtn}>₹5,000</button>
              <button type="button" className={styles.amountBtn}>₹6,000</button>
              <input
                type="number"
                className={styles.amountInput}
                placeholder="₹ Enter amount"
                aria-label="Enter amount"
              />
            </div>
            <h4 className={styles.fundsTitle}>Recommended Funds (Top performers)</h4>
            <div className={styles.fundCards}>
              <div className={styles.fundCard}>
                <img src="/hdfc-bank.png" alt="HDFC bank logo" />                
                <div className={styles.fundInfo}>
                  <span className={styles.fundName}>HDFC Mid-Cap Fund</span>
                  <span className={styles.fundReturn}>26.6% (3Y)</span>
                </div>
              </div>
              <div className={`${styles.fundCard} ${styles.fundCardActive}`}>                
                <img src="/bandhan-bank.png" alt="Bandhan bank logo" />
                <div className={styles.fundInfo}>
                  <span className={styles.fundName}>Bandhan Small Ca...</span>
                  <span className={styles.fundReturn}>32% (3Y)</span>
                </div>
              </div>
              <button type="button" className={styles.fundArrow} aria-label="View more">
                <img src="/arrow.svg" />
              </button>
            </div>
            <button type="button" className={styles.ctaBtn}>
              Start Investing Today
              <span className={styles.ptsBadge}>+20 pts</span>
            </button>
            <p className={styles.expressSetup}>
              <img src="/lightening.svg" alt="Lightening" />
              <span className="font-weight-700">Express setup:</span> Complete in under 3 minutes
            </p>
          </div>
          <StepCard stepNumber={2} buttonText="Begin Investing" description="Invest regularly to build long-term wealth. Explore diversified mutual funds and asset allocation strategies tailored to your risk profile." title="Optimize investments" points="12" key={1}/>
          <StepCard stepNumber={3} buttonText="Analyse your Mutual Funds" description="Accelerate your financial future by reviewing advanced growth options, retirement planning, and tax-efficient investment vehicles." title="Maximize growth" points="8" key={2}/>
        </div>
      </section>
    </div>
  );
}
