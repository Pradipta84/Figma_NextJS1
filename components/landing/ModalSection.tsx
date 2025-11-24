import Image from 'next/image'

import styles from '../../styles/landing-page.module.css'

const ModalSection = () => (
  <section className={styles.rectangleParent}>
    <div className={styles.rectangleDiv} />
    <div className={styles.modal}>
      <div className={styles.loremIpsumDolorSitWrapper}>
        <h3 className={styles.loremIpsumDolor23}>Lorem ipsum dolor sit</h3>
      </div>
      <div className={styles.frameParent13}>
        <div className={styles.loremIpsumDolorSitAmetConWrapper2}>
          <div className={styles.loremIpsumDolor24}>
            Lorem ipsum dolor sit amet consectetur. Habitant vestibulum vitae amet habitasse semper.
          </div>
        </div>
        <div className={styles.loremIpsumFrame}>
          <div className={styles.loremIpsumDolor24}>
            Lorem ipsum dolor sit amet consectetur. Egestas congue mattis ut placerat vitae amet suspendisse fermentum
            velit. Nibh dolor nunc id tristique sit.
          </div>
        </div>
        <div className={styles.loremIpsumFrame}>
          <div className={styles.loremIpsumDolor24}>
            Lorem ipsum dolor sit amet consectetur. Hac netus consectetur amet quisque scelerisque facilisi. Ultrices
            lectus viverra pharetra commodo.
          </div>
        </div>
      </div>
    </div>
    <Image className={styles.icons8PushPin1001} loading="lazy" width={50} height={50} sizes="100vw" alt="" src="/icons8-push-pin-100-1@2x.png" />
  </section>
)

export default ModalSection

