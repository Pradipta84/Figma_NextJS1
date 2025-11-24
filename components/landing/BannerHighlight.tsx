import Image from 'next/image'

import styles from '../../styles/landing-page.module.css'

const BannerHighlight = () => (
  <section className={styles.banner1Wrapper}>
    <div className={styles.banner1}>
      <Image className={styles.banner1ImageIcon} width={1439} height={652} sizes="100vw" alt="" src="/Banner1-Image@2x.png" />
      <button className={styles.landingPageLogo} type="button">
        <div className={styles.logo2}>LOGO</div>
      </button>
      <div className={styles.frameDiv}>
        <h1 className={styles.dolorSitAmet}>
          Lorem ipsum dolor sit amet consectetur. Quis adipiscing purus egestas aliquam viverra mi.
        </h1>
      </div>
      <section className={styles.banner1Inner}>
        <div className={styles.loremIpsumDolorSitAmetConParent}>
          <div className={styles.loremIpsumDolor12}>
            Lorem ipsum dolor sit amet consectetur. Mattis justo euismod volutpat vestibulum nisi at ac risus amet. Mi
            accumsan sagittis justo pellentesque id sed. Id tellus id luctus id. At quis nunc libero urna arcu vulputate
            sed ut. Nisl porta massa diam condimentum nulla quam.
            <br />
          </div>
          <div className={styles.loremIpsumDolor12}>
            Lorem ipsum dolor sit amet consectetur. Volutpat in dictum nec condimentum ultrices non. Ornare semper in
            tincidunt pellentesque cras mauris in vitae. At viverra quis eu malesuada vel et porttitor. Nulla luctus quam
            lacus lacus non at. Tincidunt morbi feugiat a pulvinar euismod natoque nulla ligula. Tincidunt cursus vitae
            leo.
          </div>
        </div>
      </section>
      <div className={styles.buttonWrapper}>
        <button className={styles.landingPageButton} type="button">
          <b className={styles.landingPageLoerumIpsum}>Loerum Ipsum</b>
          <Image className={styles.arrowIcon} width={16} height={14.7} sizes="100vw" alt="" src="/Arrow-11.svg" />
        </button>
      </div>
    </div>
  </section>
)

export default BannerHighlight

