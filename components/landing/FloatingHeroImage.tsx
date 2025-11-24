import Image from 'next/image'

import styles from '../../styles/landing-page.module.css'

const FloatingHeroImage = () => (
  <>
    <div className={styles.heroImage}>
      <Image className={styles.heroImageIcon} width={932} height={932} sizes="100vw" alt="" src="/Hero-Image@2x.png" />
      <div className={styles.buttonContainer}>
        <button className={styles.button21} type="button">
          <b className={styles.signIn}>Sign In</b>
        </button>
      </div>
    </div>
    <div className={styles.fadeborder} />
  </>
)

export default FloatingHeroImage

