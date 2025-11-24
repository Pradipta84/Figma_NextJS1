import Image from 'next/image'

import styles from '../../styles/landing-page.module.css'

const ServicesSection = () => (
  <section className={styles.leftContent}>
    <div className={styles.frameGroup}>
      <section className={styles.headingParent}>
        <div className={styles.heading}>
          <h3 className={styles.loremIpsumDolor2}>Lorem ipsum dolor sit</h3>
          <h1 className={styles.loremIpsumDolor3}>Lorem ipsum dolor sit amet</h1>
          <div className={styles.paragraph}>
            Lorem ipsum dolor sit amet consectetur. Amet sodales sociis facilisis donec dui. Mi porttitor ut
            aliquam mattis maecenas eget integer in nam. Non nisl iaculis at felis aliquet. Hendrerit tellus at
            purus lectus.
          </div>
        </div>
        <div className={styles.cardSection}>
          <div className={styles.card}>
            <Image
              className={styles.sflDigitalAWideShotOfAnIcon}
              loading="lazy"
              width={146}
              height={146}
              sizes="100vw"
              alt=""
              src="/sfl-digital-A-wide-shot-of-an-Indian-man-wearing-a-helmet-smili-49c4732d-08d7-4623-a72c-b1887dcbab44-1@2x.png"
            />
            <div className={styles.cardInner}>
              <div className={styles.loremIpsumDolorSitAmetConWrapper}>
                <div className={styles.loremIpsumDolor5}>
                  Lorem ipsum dolor sit amet consectetur. Vestibulum ornare fermentum feugiat.
                </div>
              </div>
            </div>
          </div>
          <div className={styles.landingPageCard}>
            <Image
              className={styles.marketingmagnetronPhotographIcon}
              loading="lazy"
              width={141}
              height={141}
              sizes="100vw"
              alt=""
              src="/marketingmagnetron-Photograph-two-men-shaking-hands-in-a-motorc-1ed4f5ad-9d5a-47e6-8cde-bc70c9d63c24-1@2x.png"
            />
            <div className={styles.cardChild}>
              <div className={styles.loremIpsumDolorSitAmetConContainer}>
                <div className={styles.loremIpsumDolor5}>
                  Lorem ipsum dolor sit amet consectetur. Dictum at ac tellus faucibus urna ullamcorper id dui
                  cursus. Venenatis.
                </div>
              </div>
            </div>
          </div>
          <div className={styles.card2}>
            <Image
              className={styles.u86879491953ProfessionalLooIcon}
              loading="lazy"
              width={144}
              height={151}
              sizes="100vw"
              alt=""
              src="/u8687949195-3-professional-looking-south-asian-men-smiling-wear-c8173649-eda1-4f30-a1f7-ab17f53adccc-1@2x.png"
            />
            <div className={styles.loremIpsumDolorSitAmetConFrame}>
              <div className={styles.loremIpsumDolor5}>
                Lorem ipsum dolor sit amet consectetur. Vestibulum nisl morbi metus gravida eu facilisi enim. Ut
                diam auctor tortor tincidunt.
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className={styles.buttonFieldWrapper}>
        <div className={styles.landingPageButtonField}>
          <button className={styles.button} type="button">
            <b className={styles.submit}>Loerum Ipsum</b>
            <Image className={styles.arrowIcon} width={16} height={14.7} sizes="100vw" alt="" src="/Arrow-1.svg" />
          </button>
          <div className={styles.phone}>
            <Image className={styles.communicationPhone} width={24} height={24} sizes="100vw" alt="" src="/Communication-Phone.svg" />
            <div className={styles.div}>123456789</div>
          </div>
        </div>
      </div>
    </div>
    <div className={styles.section1ImageWrapper}>
      <Image className={styles.section1ImageIcon} loading="lazy" width={629} height={803} sizes="100vw" alt="" src="/Section1-Image@2x.png" />
    </div>
  </section>
)

export default ServicesSection

