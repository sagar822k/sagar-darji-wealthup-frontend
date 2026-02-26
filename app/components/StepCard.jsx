import styles from "../page.module.css"

export default function StepCard({
    stepNumber,
    title,
    description,
    buttonText,
    points,  
}) {
    return <div className={styles.stepCard}>
        <span className={styles.stepLabel}>Step {stepNumber}</span>
        <h3 className={styles.stepTitle}>{title}</h3>
        <p className={styles.stepDesc}>
            {description}
        </p>

        <div className={styles.bottomSection}>
            <button
                type="button"
                className={`${styles.ctaBtn} ${styles.ctaBtnLocked}`}
            >
                {buttonText}
                <span className={styles.ptsBadgeLight}>+{points} pts</span>
            </button>

            <p className={styles.lockText}>
                <img src="/lock.svg" alt="Lock" />
                Complete step 1 (critical) to unlock
            </p>
        </div>
    </div>
}