import type { MutableRefObject } from 'react'
import Image from 'next/image'

import styles from '../../styles/landing-page.module.css'

type SliderSectionProps = {
  sliderRef: MutableRefObject<HTMLDivElement | null>
  onScroll: (direction: 'left' | 'right') => void
}

const sliderCards = [
  {
    wrapperClass: styles.contentBox,
    icon: '/Icon.svg',
    paragraph:
      'Purus maecenas quis elit eu, aliquet. Tellus porttitor ut sollicitudin sit non fringilla. Quam nunc volutpat senectus neque eget amet pharetra, euismod. Tempus, nunc, molestie imperdiet curabitur commodo euismod.',
    userThumb: '/User-Thumb@2x.png',
    userName: 'Jane Cooper',
  },
  {
    wrapperClass: styles.landingPageContentBox,
    icon: '/Icon1.svg',
    paragraph:
      'Vehicula sit sit pharetra bibendum ut risus accumsan. Purus, in metus, enim, ipsum morbi euismod pellentesque. Mattis pharetra accumsan eget est mi enim, id. Sit quam tortor eu tellus non, in euismod integer.',
    userThumb: '/User-Thumb2@2x.png',
    userName: 'Ralph Edwards',
  },
  {
    wrapperClass: styles.landingPageContentBox,
    icon: '/Icon2.svg',
    paragraph:
      'Viverra lacus suspendisse elit, adipiscing orci, non turpis etiam sapien. Viverra blandit sem neque pretium. Duis enim semper fermentum consequat aenean libero. Blandit porta leo condimentum dolor, nisi, aliquet ante laoreet.',
    userThumb: '/User-Thumb3@2x.png',
    userName: 'Courtney Henry',
  },
  {
    wrapperClass: styles.landingPageContentBox,
    icon: '/Icon3.svg',
    paragraph:
      'Hendrerit augue ut nec, senectus quis integer netus. Sagittis fusce rhoncus magnis habitant amet amet. Egestas amet habitasse amet risus tellus ornare. Hendrerit augue ut nec, senectus. Mauris egestas feugiat leo vitae praesent neque, et.',
    userThumb: '/User-Thumb4@2x.png',
    userName: 'Cameron Williamson',
  },
]

const SliderSection = ({ sliderRef, onScroll }: SliderSectionProps) => (
  <section className={styles.section8Wrapper}>
    <div className={styles.section8}>
      <section className={styles.landingPageTop}>
        <div className={styles.heading4}>
          <div className={styles.top2}>
            <h3 className={styles.landingPageCaption}>Join other Sun harvesters</h3>
            <div className={styles.landingPageMainHeadline}>Headline One</div>
            <h2 className={styles.secondaryHeadline}>{`Lorem ipsum dolor sit amet `}</h2>
          </div>
          <div className={styles.landingPageParagraph}>
            Dui euismod iaculis libero, aliquet vitae et elementum porttitor. Eleifend mi tristique condimentum congue
            fusce nunc, donec magnis commodo.
          </div>
          <div className={styles.buttonsGroup}>
            <div className={styles.button1}>
              <Image className={styles.iconJamIconsOutlineL} width={24} height={24} sizes="100vw" alt="" src="/icon-jam-icons-outline-logos-plus.svg" />
              <div className={styles.textContainer}>
                <div className={styles.buttonText}>Button Text</div>
              </div>
              <Image className={styles.communicationPhone} width={24} height={24} sizes="100vw" alt="" src="/icon-jam-icons-outline-logos-arrow-right.svg" />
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
        <div className={styles.right}>
          <button className={styles.button4} type="button">
            <b className={styles.signIn}>Lorem Ipsum</b>
          </button>
        </div>
      </section>
      <div className={styles.slider} ref={sliderRef}>
        {sliderCards.map(({ wrapperClass, icon, paragraph, userThumb, userName }, index) => (
          <section className={wrapperClass} key={`slider-card-${index}`}>
            <Image className={styles.pictureIcon} width={380} height={220} sizes="100vw" alt="" src="/Picture@2x.png" />
            <div className={styles.content3}>
              <Image className={styles.icon4} width={64} height={64} sizes="100vw" alt="" src={icon} />
              <div className={styles.titleCategory}>
                <div className={styles.category}>Category</div>
                <div className={styles.titleContainer}>
                  <b className={styles.landingPageTitle}>{`Title `}</b>
                  <div className={styles.landingPageBadge}>
                    <Image className={styles.iconIconoirCancel} width={16} height={16} sizes="100vw" alt="" src="/icon-jam-icons-outline-logos-circle.svg" />
                    <div className={styles.textContainer3}>
                      <div className={styles.text}>+2,5%</div>
                    </div>
                    <Image className={styles.iconIconoirStatUp} width={16} height={16} sizes="100vw" alt="" src="/icon-iconoir-stat-up.svg" />
                  </div>
                  <Image className={styles.iconJamIconsOutlineL2} width={24} height={24} sizes="100vw" alt="" src="/icon-jam-icons-outline-logos-pencil.svg" />
                </div>
              </div>
              <Image className={styles.landingPagePictureIcon} width={348} height={220} sizes="100vw" alt="" src="/Picture1@2x.png" />
              <div className={styles.paragraph2}>{paragraph}</div>
              <div className={styles.userCard}>
                <Image className={styles.userThumbIcon} width={64} height={64} sizes="100vw" alt="" src={userThumb} />
                <div className={styles.details}>
                  <div className={styles.landingPageCategory}>{userName}</div>
                </div>
              </div>
            </div>
            <div className={styles.landingPageButtonsGroup}>
              <div className={styles.button5}>
                <Image className={styles.iconJamIconsOutlineL} width={24} height={24} sizes="100vw" alt="" src="/icon-jam-icons-outline-logos-plus.svg" />
                <div className={styles.textContainer}>
                  <div className={styles.buttonText}>Button Text</div>
                </div>
                <Image className={styles.communicationPhone} width={24} height={24} sizes="100vw" alt="" src="/icon-jam-icons-outline-logos-arrow-right.svg" />
              </div>
              <div className={styles.button6}>
                <Image className={styles.iconJamIconsOutlineL} width={24} height={24} sizes="100vw" alt="" src="/icon-jam-icons-outline-logos-plus1.svg" />
                <div className={styles.textContainer}>
                  <div className={styles.buttonText}>Button Text</div>
                </div>
                <Image className={styles.communicationPhone} width={24} height={24} sizes="100vw" alt="" src="/icon-jam-icons-outline-logos-arrow-right1.svg" />
              </div>
            </div>
            <div className={styles.badge2}>
              <Image className={styles.iconIconoirCancel} width={16} height={16} sizes="100vw" alt="" src="/icon-jam-icons-outline-logos-circle1.svg" />
              <div className={styles.textContainer3}>
                <div className={styles.text}>Featured</div>
              </div>
              <Image className={styles.iconIconoirCancel} width={16} height={16} sizes="100vw" alt="" src="/icon-iconoir-cancel.svg" />
            </div>
            <Image className={styles.landingPageUserThumbIcon} width={96} height={96} sizes="100vw" alt="" src="/User-Thumb1@2x.png" />
          </section>
        ))}
      </div>
      <div className={styles.section8Arrows}>
        <button type="button" className={styles.section8ArrowButton} onClick={() => onScroll('left')} aria-label="Previous cards">
          <span className={styles.section8ArrowIcon}>←</span>
        </button>
        <button type="button" className={styles.section8ArrowButton} onClick={() => onScroll('right')} aria-label="Next cards">
          <span className={styles.section8ArrowIcon}>→</span>
        </button>
      </div>
      <div className={styles.arrows}>
        <div className={styles.button13}>
          <Image className={styles.iconJamIconsOutlineL2} width={24} height={24} sizes="100vw" alt="" src="/icon-jam-icons-outline-logos-plus1.svg" />
          <div className={styles.textContainer19}>
            <div className={styles.buttonText}>Request a Quote</div>
          </div>
          <Image className={styles.iconIconoirArrowLeft} width={24} height={24} sizes="100vw" alt="" src="/icon-iconoir-arrow-left.svg" />
        </div>
        <div className={styles.button13}>
          <Image className={styles.iconJamIconsOutlineL2} width={24} height={24} sizes="100vw" alt="" src="/icon-jam-icons-outline-logos-plus1.svg" />
          <div className={styles.textContainer19}>
            <div className={styles.buttonText20}>Request a Quote</div>
          </div>
          <Image className={styles.iconIconoirArrowLeft} width={24} height={24} sizes="100vw" alt="" src="/icon-iconoir-arrow-right.svg" />
        </div>
      </div>
    </div>
  </section>
)

export default SliderSection

