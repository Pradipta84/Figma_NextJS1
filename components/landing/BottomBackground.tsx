import Image from 'next/image'

import styles from '../../styles/landing-page.module.css'

const BottomBackground = () => (
  <section className={styles.wrapperBgGraphicParent}>
    <div className={styles.wrapperBgGraphic2}>
      <Image className={styles.bgGraphicIcon2} width={1900.1} height={2069.7} sizes="100vw" alt="" src="/Bg-Graphic2@2x.png" />
    </div>
    <div className={styles.section1border} />
  </section>
)

export default BottomBackground

