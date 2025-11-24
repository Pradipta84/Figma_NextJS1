import type { FC } from 'react'
import Image from 'next/image'

import Icons from '../icons'
import IconJamIconsOutlineLogosCircle from '../icon-jam-icons-outline-logos-circle'
import styles from '../../styles/landing-page.module.css'

type ToolsSectionProps = {
  items: { text: string; iconRight: boolean; iconLeft: boolean }[]
}

const ToolsSection: FC<ToolsSectionProps> = ({ items }) => (
  <section className={styles.section9Wrapper}>
    <div className={styles.section9}>
      <Icons />
      <div className={styles.header}>
        <section className={styles.content7}>
          <div className={styles.sectionText}>
            <div className={styles.top2}>
              <b className={styles.caption2}>Caption</b>
              <div className={styles.mainHeadline2}>Headline One</div>
              <h2 className={styles.secondaryHeadline}>{`Lorem ipsum dolor sit amet `}</h2>
            </div>
            <div className={styles.paragraph6}>
              Egestas fringilla aliquam leo, habitasse arcu varius lorem elit. Neque pellentesque donec et tellus ac
              varius tortor, bibendum. Nulla felis ac turpis at amet. Purus malesuada placerat arcu at enim elit in
              accumsan.
            </div>
            <div className={styles.buttonsGroup5}>
              <div className={styles.button15}>
                <Image className={styles.iconJamIconsOutlineL4} width={24} height={24} sizes="100vw" alt="" src="/icon-jam-icons-outline-logos-plus1.svg" />
                <div className={styles.textContainer2}>
                  <div className={styles.buttonText}>Check the tools</div>
                </div>
                <Image className={styles.iconJamIconsOutlineL5} width={24} height={24} sizes="100vw" alt="" src="/icon-jam-icons-outline-logos-arrow-right1.svg" />
                <div className={styles.badge}>
                  <div className={styles.text}>9</div>
                </div>
              </div>
              <div className={styles.landingPageButton2}>
                <Image className={styles.iconJamIconsOutlineL2} width={24} height={24} sizes="100vw" alt="" src="/icon-jam-icons-outline-logos-plus1.svg" />
                <div className={styles.landingPageTextContainer}>
                  <div className={styles.buttonText}>Button Text</div>
                </div>
                <Image className={styles.iconIconoirArrowLeft} width={24} height={24} sizes="100vw" alt="" src="/icon-jam-icons-outline-logos-arrow-right1.svg" />
              </div>
              <div className={styles.landingPageButton3}>
                <Image className={styles.iconJamIconsOutlineL4} width={24} height={24} sizes="100vw" alt="" src="/icon-jam-icons-outline-logos-plus1.svg" />
                <div className={styles.textContainer2}>
                  <div className={styles.buttonText}>Button Text</div>
                </div>
                <Image className={styles.iconJamIconsOutlineL5} width={24} height={24} sizes="100vw" alt="" src="/icon-jam-icons-outline-logos-arrow-right1.svg" />
                <div className={styles.badge}>
                  <div className={styles.text}>9</div>
                </div>
              </div>
            </div>
          </div>
          <div className={styles.loremIpsumFrame}>
            {items.map((item, index) => (
              <IconJamIconsOutlineLogosCircle key={`icons-outline-${index}`} {...item} />
            ))}
          </div>
          <div className={styles.sectionText}>
            <div className={styles.top4}>
              <b className={styles.caption3}>Caption</b>
              <div className={styles.mainHeadline3}>Headline One</div>
              <div className={styles.secondaryHeadline3}>Improve workflow</div>
            </div>
            <div className={styles.paragraph7}>
              Egestas fringilla aliquam leo, habitasse arcu varius lorem elit. Neque pellentesque donec et tellus ac
              varius tortor, bibendum. Nulla felis ac turpis at amet. Purus malesuada placerat arcu at enim elit in
              accumsan.
            </div>
            <div className={styles.buttonsGroup6}>
              <div className={styles.button16}>
                <Image className={styles.iconJamIconsOutlineL4} width={24} height={24} sizes="100vw" alt="" src="/icon-jam-icons-outline-logos-plus1.svg" />
                <div className={styles.textContainer24}>
                  <div className={styles.buttonText}>Check tools</div>
                </div>
                <Image className={styles.iconJamIconsOutlineL5} width={24} height={24} sizes="100vw" alt="" src="/icon-jam-icons-outline-logos-arrow-right1.svg" />
                <div className={styles.badge}>
                  <div className={styles.text}>9</div>
                </div>
              </div>
              <div className={styles.button23}>
                <Image className={styles.iconJamIconsOutlineL2} width={24} height={24} sizes="100vw" alt="" src="/icon-jam-icons-outline-logos-plus1.svg" />
                <div className={styles.landingPageTextContainer}>
                  <div className={styles.buttonText}>Button Text</div>
                </div>
                <Image className={styles.iconIconoirArrowLeft} width={24} height={24} sizes="100vw" alt="" src="/icon-jam-icons-outline-logos-arrow-right1.svg" />
              </div>
              <div className={styles.button33}>
                <Image className={styles.iconJamIconsOutlineL4} width={24} height={24} sizes="100vw" alt="" src="/icon-jam-icons-outline-logos-plus1.svg" />
                <div className={styles.textContainer2}>
                  <div className={styles.buttonText}>Button Text</div>
                </div>
                <Image className={styles.iconJamIconsOutlineL5} width={24} height={24} sizes="100vw" alt="" src="/icon-jam-icons-outline-logos-arrow-right1.svg" />
                <div className={styles.badge}>
                  <div className={styles.text}>9</div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <Image className={styles.section9ImageIcon} width={600} height={406} sizes="100vw" alt="" src="/Section9-Image@2x.png" />
      </div>
    </div>
  </section>
)

export default ToolsSection

