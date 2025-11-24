import Image from 'next/image'

import styles from '../../styles/landing-page.module.css'

const FaqSection = () => (
  <section className={styles.faqWrapper}>
    <div className={styles.faq}>
      <div className={styles.title6}>
        <h2 className={styles.requestAQuote}>FREQUENTLY ASKED QUESTIONS (FAQs)</h2>
      </div>
      <div className={styles.questions}>
        <div className={styles.title}>
          <section className={styles.section}>
            <div className={styles.loremIpsumDolorSitAmetConGroup}>
              <div className={styles.loremIpsumDolor27}>Lorem ipsum dolor sit amet consectetur?</div>
              <div className={styles.loremIpsumDolor28}>
                Lorem ipsum dolor sit amet consectetur. Vulputate amet aliquet morbi suspendisse convallis. Urna a urna
                lectus donec felis risus duis pellentesque. Pellentesque ultricies ipsum.
              </div>
            </div>
            <Image className={styles.communicationPhone} loading="lazy" width={24} height={24} sizes="100vw" alt="" src="/plus.svg" />
          </section>
          <div className={styles.landingPageDiv}>
            <div className={styles.loremIpsumDolor27}>Lorem ipsum dolor sit amet consectetur?</div>
            <Image className={styles.communicationPhone} width={24} height={24} sizes="100vw" alt="" src="/plus1.svg" />
          </div>
          <div className={styles.landingPageDiv}>
            <div className={styles.loremIpsumDolor27}>Lorem ipsum dolor sit amet consectetur</div>
            <Image className={styles.communicationPhone} width={24} height={24} sizes="100vw" alt="" src="/plus1.svg" />
          </div>
          <div className={styles.div3}>
            <div className={styles.loremIpsumDolor31}>Lorem ipsum dolor sit amet consectetur?</div>
            <Image className={styles.communicationPhone} width={24} height={24} sizes="100vw" alt="" src="/plus1.svg" />
          </div>
          <div className={styles.div3}>
            <div className={styles.loremIpsumDolor31}>Lorem ipsum dolor sit amet consectetur?</div>
            <Image className={styles.communicationPhone} width={24} height={24} sizes="100vw" alt="" src="/plus1.svg" />
          </div>
        </div>
      </div>
    </div>
  </section>
)

export default FaqSection

