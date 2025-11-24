import Image from 'next/image'

import styles from '../../styles/landing-page.module.css'

const PrimaryCtaSection = () => (
  <section className={styles.ctaWrapper}>
    <div className={styles.cta}>
      <div className={styles.logoWrapper}>
        <h2 className={styles.logo}>LOGO</h2>
      </div>
      <div className={styles.landingPageSection6}>
        <div className={styles.landingPageLoremIpsumDolorSitAmetConParent}>
          <h1 className={styles.loremIpsumDolor33}>Lorem ipsum dolor sit amet consectetur. Dui.</h1>
          <div className={styles.loremIpsumDolorSitAmetConWrapper5}>
            <div className={styles.loremIpsumDolor34}>
              Lorem ipsum dolor sit amet consectetur. Nisl faucibus vitae porttitor pharetra tempor quis arcu. Ipsum
              nullam.
            </div>
          </div>
        </div>
        <div className={styles.section6Inner}>
          <button className={styles.button} type="button">
            <b className={styles.submit}>Loerum Ipsum</b>
            <Image className={styles.arrowIcon} width={16} height={14.7} sizes="100vw" alt="" src="/Arrow-1.svg" />
          </button>
        </div>
      </div>
    </div>
  </section>
)

export default PrimaryCtaSection

