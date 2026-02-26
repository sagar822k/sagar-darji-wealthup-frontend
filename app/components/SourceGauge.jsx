"use client";

import styles from "./ScoreGauge.module.css";

export default function ScoreGauge({
  score = 43,
  max = 100,
  goodScore = 70,
  betterThan = 46,
}) {
  const percentage = score / max;
  const goodPercentage = goodScore / max;

  const radius = 120;
  const stroke = 20;
  const circumference = Math.PI * radius; // half circle

  const dashOffset = circumference * (1 - percentage);

  const pointsNeeded = goodScore - score;

  return (
    <div className={styles.wrapper}>
      <div className={styles.gaugeBox}>
        <svg
          width="350"
          height="220"
          viewBox="0 0 350 220"
        >
          {/* Background Arc */}
          <path
            d="M 30 150 A 120 120 0 0 1 270 150"
            fill="none"
            stroke="#e5e7eb"
            strokeWidth={stroke}
            strokeLinecap="round"
          />

          {/* Progress Arc */}
          <path
            d="M 30 150 A 120 120 0 0 1 270 150"
            fill="none"
            stroke="url(#grad)"
            strokeWidth={stroke}
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            strokeLinecap="round"
            className={styles.progress}
          />

          <defs>
            <linearGradient id="grad">
              <stop offset="0%" stopColor="#ff6b6b" />
              <stop offset="100%" stopColor="#ff8c42" />
            </linearGradient>
          </defs>
        </svg>

        {/* Score Text */}
        <div className={styles.scoreText}>
          <div className={styles.scoreNumber}>{score}</div>
          <div className={styles.scoreLabel}>
            Current&nbsp;WealthUp&nbsp;Score
          </div>
        </div>

        {/* Tooltip */}
        <div
          className={styles.tooltip}
          style={{
            left: `${goodPercentage * 100}%`,
          }}
        >
          You need <b>+{pointsNeeded}</b> points to<br/>reach a{" "}
          <span className={styles.good}>good</span> score of{" "}
          <b>{goodScore}</b>
        </div>
      </div>

      <div className={styles.bottomText}>
        Better than <b>{betterThan}%</b> of peers
      </div>
    </div>
  );
}