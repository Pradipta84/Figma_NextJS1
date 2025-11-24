import Image from 'next/image'

import styles from '../../styles/landing-page.module.css'

const FeatureSection = () => (
  <section className={styles.section7Wrapper}>
    <div className={styles.section7}>
      <section className={styles.section7Inner}>
        <div className={styles.landingPageHeadingParent}>
          <div className={styles.heading3}>
            <h3 className={styles.loremIpsumDolor2}>{`Lorem ipsum `}</h3>
            <h1 className={styles.loremIpsumDolorContainer}>
              <span>{`Lorem `}</span>
              <span className={styles.ipsumDolorSit}>ipsum dolor sit amet consectetur. Enim donec.</span>
            </h1>
            <div className={styles.paragraph}>
              Lorem ipsum dolor sit amet consectetur. Vel pellentesque odio enim amet non. <br />
            </div>
          </div>
          <div className={styles.frameParent8}>
            <div className={styles.frameParent9}>
              <div className={styles.frameParent10}>
                <div className={styles.loremIpsumWrapper}>
                  <div className={styles.loremIpsum5}>Lorem Ipsum</div>
                </div>
                <div className={styles.loremIpsumFrame}>
                  <div className={styles.loremIpsum6}>Lorem Ipsum</div>
                </div>
              </div>
              <div className={styles.frameParent11}>
                <div className={styles.loremIpsumFrame}>
                  <div className={styles.loremIpsum7}>Lorem Ipsum</div>
                </div>
                <div className={styles.loremIpsumWrapper3}>
                  <div className={styles.loremIpsum9}>Lorem Ipsum</div>
                </div>
                <div className={styles.loremIpsumWrapper4}>
                  <h3 className={styles.loremIpsum10}>Lorem Ipsum</h3>
                </div>
              </div>
            </div>
            <button className={styles.button2} type="button">
              <b className={styles.submit}>Loerum Ipsum</b>
              <Image className={styles.arrowIcon} width={16} height={14.7} sizes="100vw" alt="" src="/Arrow-1.svg" />
            </button>
          </div>
        </div>
      </section>
      <Image className={styles.section7ImageIcon} loading="lazy" width={550} height={550} sizes="100vw" alt="" src="/Section7-Image@2x.png" />
      <div className={styles.section7Child} />
    </div>
  </section>
)

export default FeatureSection

