import Image from 'next/image'

import styles from '../../styles/landing-page.module.css'

const LogoWallSection = () => (
  <section className={styles.landingPageChild}>
    <div className={styles.landingPageFrameParent}>
      <div className={styles.landingPageLoremIpsumDolorSitAmetConWrapper}>
        <h1 className={styles.loremIpsumDolor14}>Lorem ipsum dolor sit amet consectetur. Commodo leo amet.</h1>
      </div>
      <section className={styles.frameSection}>
        <div className={styles.frameWrapper}>
          <div className={styles.heroMotocorpsvg1Parent}>
            <Image className={styles.heroMotocorpsvg1Icon} loading="lazy" width={86} height={97} sizes="100vw" alt="" src="/Hero-MotoCorp-svg-1@2x.png" />
            <Image className={styles.hondaLogosvg1Icon} loading="lazy" width={121} height={97} sizes="100vw" alt="" src="/Honda-Logo-svg-1@2x.png" />
            <Image className={styles.bajajAutoLogo1Icon} loading="lazy" width={160} height={90} sizes="100vw" alt="" src="/Bajaj-Auto-Logo-1@2x.png" />
            <Image className={styles.tvsMotorCompanyLogo1Icon} loading="lazy" width={222} height={62} sizes="100vw" alt="" src="/TVS-Motor-Company-Logo-1@2x.png" />
          </div>
        </div>
        <div className={styles.royalEnfieldLogo2014PresenParent}>
          <Image className={styles.royalEnfieldLogo2014PresenIcon} width={238} height={58} sizes="100vw" alt="" src="/royal-enfield-logo-2014-present-1024x742-1@2x.png" />
          <Image className={styles.cb22fE2a34861851a5f2060bd6Icon} width={173} height={60} sizes="100vw" alt="" src="/648cb22f-e2a3-4861-851a-5f2060bd6dad-1@2x.png" />
          <Image className={styles.ktmLogosvg1Icon} width={136} height={53} sizes="100vw" alt="" src="/KTM-Logo-svg-1@2x.png" />
          <Image className={styles.atherlogo1Icon} width={205} height={74} sizes="100vw" alt="" src="/AtherLogo-1@2x.png" />
        </div>
        <div className={styles.landingPageFrameWrapper}>
          <div className={styles.olaElectric1Parent}>
            <Image className={styles.olaElectric1Icon} width={185} height={92} sizes="100vw" alt="" src="/Ola-Electric-1@2x.png" />
            <Image className={styles.newLogo11Icon} width={167} height={83} sizes="100vw" alt="" src="/new-logo-1-1@2x.png" />
            <Image className={styles.ultravioletteLogo1Icon} width={287} height={61} sizes="100vw" alt="" src="/Ultraviolette-Logo-1@2x.png" />
            <Image className={styles.ani202211011219271Icon} width={101} height={143} sizes="100vw" alt="" src="/ANI-20221101121927-1@2x.png" />
          </div>
        </div>
      </section>
    </div>
  </section>
)

export default LogoWallSection

