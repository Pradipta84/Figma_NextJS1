import Image from 'next/image'

import styles from '../../styles/landing-page.module.css'

const AppPromoSection = () => (
  <section className={styles.mockupWrapper}>
    <div className={styles.mockup}>
      <Image className={styles.mockupChild} loading="lazy" width={1074.4} height={717} sizes="100vw" alt="" src="/Group-1171275081@2x.png" />
      <section className={styles.mockupInner}>
        <div className={styles.landingPageLoremIpsumParent}>
          <h3 className={styles.loremIpsum3}>Lorem Ipsum</h3>
          <h1 className={styles.loremIpsumDolor18}>Lorem ipsum dolor sit amet</h1>
          <div className={styles.loremIpsumDolor19}>
            Lorem ipsum dolor sit amet consectetur. Vulputate amet aliquet morbi suspendisse convallis. Urna a urna lectus
            donec felis risus duis pellentesque. Pellentesque ultricies ipsum.
          </div>
        </div>
      </section>
      <div className={styles.googlePlayStoreBadgeEnsvgParent}>
        <Image
          className={styles.googlePlayStoreBadgeEnsvgIcon}
          width={140}
          height={41.5}
          sizes="100vw"
          alt=""
          src="/Google-Play-Store-badge-EN-svg-1@2x.png"
        />
        <Image
          className={styles.googlePlayStoreBadgeEnsvgIcon}
          width={140}
          height={41.5}
          sizes="100vw"
          alt=""
          src="/Download-on-the-App-Store-Badge-svg-1@2x.png"
        />
      </div>
    </div>
  </section>
)

export default AppPromoSection

