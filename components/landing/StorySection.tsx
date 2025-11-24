import Image from 'next/image'

import styles from '../../styles/landing-page.module.css'

const StorySection = () => (
  <section className={styles.section11Wrapper}>
    <div className={styles.section11}>
      <section className={styles.heading7}>
        <div className={styles.top5}>
          <b className={styles.caption2}>Caption</b>
          <div className={styles.mainHeadline2}>Find similar stories</div>
          <h2 className={styles.secondaryHeadline}>{`Lorem ipsum dolor sit amet `}</h2>
        </div>
        <div className={styles.paragraph8}>
          Aliquet sed nulla tincidunt pulvinar sed fames sit facilisis dictumst. Ornare faucibus quis velit fringilla
          aliquam ultricies. Malesuada ut aliquam at ac est nisi, interdum etiam dignissim. Sed ut vestibulum eget purus
          ornare. Risus elit et fringilla habitant ut facilisi.
        </div>
        <div className={styles.buttonsGroup7}>
          <div className={styles.button18}>
            <Image className={styles.iconJamIconsOutlineL} width={24} height={24} sizes="100vw" alt="" src="/icon-jam-icons-outline-logos-plus.svg" />
            <div className={styles.textContainer27}>
              <b className={styles.buttonText26}>Start For Free</b>
            </div>
            <Image className={styles.communicationPhone} width={24} height={24} sizes="100vw" alt="" src="/icon-jam-icons-outline-logos-arrow-right.svg" />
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
      </section>
      <div className={styles.card3}>
        <Image className={styles.section11ImageIcon} loading="lazy" width={680} height={412} sizes="100vw" alt="" src="/Section11-Image@2x.png" />
        <section className={styles.contentBox4}>
          <Image className={styles.pictureIcon} width={380} height={220} sizes="100vw" alt="" src="/Picture2@2x.png" />
          <div className={styles.content8}>
            <Image className={styles.icon8} width={64} height={64} sizes="100vw" alt="" src="/Icon.svg" />
            <div className={styles.titleCategory4}>
              <h3 className={styles.category8}>{`Artist & Investor`}</h3>
              <div className={styles.titleContainer4}>
                <div className={styles.loremIpsumDolor24}>
                  Enim sagittis, sit porttitor morbi lobortis amet, libero adipiscing auctor. Malesuada tristique
                  libero, id netus tincidunt. Egestas ac arcu amet nisl quis est ...
                </div>
                <div className={styles.badge14}>
                  <Image className={styles.iconIconoirCancel} width={16} height={16} sizes="100vw" alt="" src="/icon-jam-icons-outline-logos-circle.svg" />
                  <div className={styles.textContainer3}>
                    <div className={styles.text}>+2,5%</div>
                  </div>
                  <Image className={styles.iconIconoirStatUp} width={16} height={16} sizes="100vw" alt="" src="/icon-iconoir-stat-up.svg" />
                </div>
                <Image className={styles.iconJamIconsOutlineL} width={24} height={24} sizes="100vw" alt="" src="/icon-jam-icons-outline-logos-pencil.svg" />
              </div>
            </div>
            <Image className={styles.landingPagePictureIcon} width={348} height={220} sizes="100vw" alt="" src="/Picture3@2x.png" />
            <div className={styles.paragraph9}>Egestas elit dui scelerisque ut eu purus aliquam vitae habitasse.</div>
            <div className={styles.userCard4}>
              <Image className={styles.userThumbIcon8} width={64} height={64} sizes="100vw" alt="" src="/User-Thumb@2x.png" />
              <div className={styles.details4}>
                <div className={styles.landingPageCategory}>Jane Doe</div>
                <div className={styles.category10}>Senior Designer</div>
              </div>
            </div>
          </div>
          <div className={styles.buttonsGroup8}>
            <div className={styles.button19}>
              <Image className={styles.iconJamIconsOutlineL4} width={24} height={24} sizes="100vw" alt="" src="/icon-jam-icons-outline-logos-plus1.svg" />
              <div className={styles.textContainer24}>
                <div className={styles.buttonText}>Read Full Story</div>
              </div>
              <Image className={styles.iconJamIconsOutlineL5} width={24} height={24} sizes="100vw" alt="" src="/icon-jam-icons-outline-logos-arrow-right2.svg" />
              <div className={styles.badge}>
                <div className={styles.text}>9</div>
              </div>
            </div>
            <div className={styles.button20}>
              <Image className={styles.iconJamIconsOutlineL2} width={24} height={24} sizes="100vw" alt="" src="/icon-jam-icons-outline-logos-plus1.svg" />
              <div className={styles.landingPageTextContainer}>
                <div className={styles.buttonText}>Event Details</div>
              </div>
              <Image className={styles.iconJamIconsOutlineL2} width={24} height={24} sizes="100vw" alt="" src="/icon-jam-icons-outline-logos-arrow-right1.svg" />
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
      </div>
      <div className={styles.sliderCues}>
        <div className={styles.sliderCuesChild} />
        <div className={styles.sliderCuesItem} />
        <div className={styles.sliderCuesChild} />
        <div className={styles.sliderCuesChild} />
        <div className={styles.sliderCuesChild} />
      </div>
    </div>
  </section>
)

export default StorySection

