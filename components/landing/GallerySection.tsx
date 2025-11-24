import Image from 'next/image'

import styles from '../../styles/landing-page.module.css'

const galleryImages = [
  {
    className: styles.inklings23GenerateAnImageOIcon,
    src: '/inklings23-generate-an-image-of-bikers-on-sports-bikes-going-to-5f6b27fb-9136-4335-83e7-8f5ffa26ae20-2@2x.png',
    width: 135,
    height: 210,
  },
  {
    className: styles.minghamAGroupOfMotorcyclisIcon,
    src: '/mingham-A-group-of-motorcyclists-on-the-road-each-riding-their-10f046d4-7af9-4e1d-8c17-34e51aba49e7-1@2x.png',
    width: 135.1,
    height: 241,
  },
  {
    className: styles.eugenia83179FiveRidersDrivIcon,
    src: '/eugenia-83179-five-riders-driving-motorbikes-at-night-on-Linzer-8c42f2b7-dac0-4115-9f89-21098bf6dbaf-1@2x.png',
    width: 459,
    height: 240,
  },
  {
    className: styles.rektzedGroupRideSportbikeMIcon,
    src: '/rektzed-group-ride-sportbike-motorcycles-real-shot-from-behind-978f828d-5494-49e8-ab02-79b285128831-1@2x.png',
    width: 459,
    height: 239,
  },
  {
    className: styles.landingPageMarketingmagnetronPhotographIcon,
    src: '/marketingmagnetron-Photograph-two-men-shaking-hands-in-a-motorc-1ed4f5ad-9d5a-47e6-8cde-bc70c9d63c24-2@2x.png',
    width: 459,
    height: 240,
  },
  {
    className: styles.adryanaputriThreeTouringMotIcon,
    src: '/adryanaputri-Three-touring-motorbikers-on-top-of-a-mountain-wea-63201d91-ae2d-4f7b-874f-d1b141419735-1@2x.png',
    width: 624,
    height: 312,
  },
  {
    className: styles.twowheelbanditoARowOfUsedIcon,
    src: '/twowheelbandito-A-row-of-used-sportbikes-in-a-dealership-Photo-28249471-75cf-4460-891e-e88f96c71a7c-2@2x.png',
    width: 135,
    height: 210,
  },
  {
    className: styles.danazivovAGroupOfSecurityIcon,
    src: '/danazivov-a-group-of-security-guards-dressed-in-black-standing-ea70c97b-c6f6-48d1-8c8e-8482472ca252-1@2x.png',
    width: 135,
    height: 231,
  },
]

const GallerySection = () => (
  <section className={styles.section6Wrapper}>
    <div className={styles.section6}>
      <section className={styles.content2}>
        <div className={styles.top}>
          <h3 className={styles.caption}>NO LIMITS</h3>
          <div className={styles.mainHeadline}>Unlimited ideas for your projects</div>
          <h1 className={styles.secondaryHeadline}>{`Lorem ipsum dolor sit amet `}</h1>
        </div>
        <div className={styles.paragraph}>
          Lorem ipsum dolor sit amet consectetur. Nisl faucibus vitae porttitor pharetra tempor quis arcu. Ipsum nullam.
        </div>
        <button className={styles.loerumIpsumParent} type="button">
          <b className={styles.submit}>Loerum Ipsum</b>
          <Image className={styles.arrowIcon} width={16} height={14.7} sizes="100vw" alt="" src="/Arrow-1.svg" />
        </button>
      </section>
      <div className={styles.section6Images}>
        {galleryImages.map(({ className, src, width, height }, index) => (
          <Image key={`gallery-${index}`} className={className} loading="lazy" width={width} height={height} sizes="100vw" alt="" src={src} />
        ))}
      </div>
    </div>
  </section>
)

export default GallerySection

