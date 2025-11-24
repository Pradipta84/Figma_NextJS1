import Image from 'next/image'

import styles from '../../styles/landing-page.module.css'

const CalloutSection = () => (
  <section className={styles.section10}>
    <section className={styles.headingParent2}>
      <div className={styles.heading6}>
        <h1 className={styles.loremIpsumDolor21}>Lorem ipsum dolor sit amet consectetur. Dignissim tellus.</h1>
        <div className={styles.loremIpsumDolor22}>
          Lorem ipsum dolor sit amet consectetur. In malesuada morbi mi blandit laoreet urna sapien quam pulvinar. Dolor
          aliquet est tortor tincidunt ultricies feugiat mauris. Aliquam platea turpis porta nisl felis. Massa in
          facilisis semper libero eget eu quisque bibendum platea. Tortor fames.
        </div>
      </div>
      <button className={styles.button2} type="button">
        <b className={styles.submit}>Loerum Ipsum</b>
        <Image className={styles.arrowIcon} width={16} height={14.7} sizes="100vw" alt="" src="/Arrow-1.svg" />
      </button>
    </section>
    <Image className={styles.section10ImageIcon} loading="lazy" width={570} height={570} sizes="100vw" alt="" src="/Section10-Image@2x.png" />
  </section>
)

export default CalloutSection

