import type { FC } from 'react'
import Image from 'next/image'

import FrameComponent from '../frame-component'
import styles from '../../styles/landing-page.module.css'

type ProcessSectionProps = {
  items: Record<string, never>[]
}

const ProcessSection: FC<ProcessSectionProps> = ({ items }) => (
  <section className={styles.section2Wrapper}>
    <div className={styles.section2}>
      <div className={styles.frameContainer}>
        <section className={styles.headingGroup}>
          <div className={styles.landingPageHeading}>
            <h3 className={styles.landingPageCaption}>{`Lorem ipsum dolor sit amet `}</h3>
            <h1 className={styles.loremIpsumDolor9}>Lorem ipsum dolor sit amet consectetur. Eu elit.</h1>
            <div className={styles.loremIpsumDolor10}>
              {
                'Lorem ipsum dolor sit amet consectetur. Mauris ullamcorper etiam leo eleifend condimentum in vitae faucibus. Amet massa malesuada sit pretium. Donec pharetra erat lacus suspendisse ornare. '
              }
            </div>
          </div>
          <div className={styles.landingPageContent}>
            {items.map((item, index) => (
              <FrameComponent key={`process-item-${index}`} {...item} />
            ))}
          </div>
        </section>
        <div className={styles.section2ImageWrapper}>
          <Image className={styles.section2ImageIcon} loading="lazy" width={577.4} height={620} sizes="100vw" alt="" src="/Section2-Image@2x.png" />
        </div>
      </div>
      <div className={styles.section2Child} />
    </div>
  </section>
)

export default ProcessSection

