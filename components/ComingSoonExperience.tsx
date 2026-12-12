import styles from "./ComingSoonExperience.module.css";

export default function ComingSoonExperience() {
  return (
    <main className={styles.stage}>
      <section className={styles.hero} aria-label="BRIPP coming soon">
        <div className={styles.oxideRibbon} aria-hidden="true">
          <div className={styles.ribbonType}>
            <span>BUILT DIFFERENT</span><span>BRIPP®</span>
            <span>BUILT DIFFERENT</span><span>BRIPP®</span>
            <span>BUILT DIFFERENT</span><span>BRIPP®</span>
            <span>BUILT DIFFERENT</span><span>BRIPP®</span>
          </div>
        </div>

        <header className={styles.topbar}>
          <a className={styles.brandMark} href="/" aria-label="BRIPP">BRIPP<sup>®</sup></a>
          <span className={`${styles.topMeta} ${styles.center}`}>INDEPENDENT LABEL / KARACHI</span>
          <span className={styles.topMeta}>PRE-LAUNCH&nbsp; / &nbsp;001</span>
        </header>

        <div className={styles.heroMain}>
          <div className={styles.eyebrowRow}>
            <span>A NEW INDEPENDENT LABEL</span>
            <span><i className={styles.liveDot}/>TRANSMISSION ACTIVE</span>
          </div>
          <h1 className={styles.title}><span>COMING</span><span>SOON</span></h1>
          <div className={styles.subline}>
            <p>WE&apos;RE BUILDING SOMETHING<br/>WORTH THE WAIT.</p>
            <div className={styles.scrollCue} aria-hidden="true"><span>STAY TUNED</span></div>
          </div>
        </div>

        <footer className={styles.heroFoot}>
          <span>BRIPP® / EST. 2026</span>
          <span className={styles.footCenter}>24° 51&apos; N&nbsp; / &nbsp;67° 00&apos; E</span>
          <span>BUILT DIFFERENT.</span>
        </footer>
      </section>
    </main>
  );
}
