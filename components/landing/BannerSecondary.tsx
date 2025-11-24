import Image from 'next/image'

import styles from '../../styles/landing-page.module.css'

const BannerSecondary = () => (
  <section className={styles.banner2}>
    <Image
      className={styles.blvkbeatsALofiAnimieRoomTIcon}
      loading="lazy"
      width={1444.8}
      height={607}
      sizes="100vw"
      alt=""
      src="/blvkbeats-a-lofi-animie-room-that-has-many-drum-machines-and-ke-f29fb2ca-7188-4318-9334-b9054c20e415-1@2x.png"
    />
    <div className={styles.logoContainer}>
      <h2 className={styles.logo}>LOGO</h2>
    </div>
    <div className={styles.dolorSitAmetConsecteturQuWrapper}>
      <h1 className={styles.dolorSitAmet}>
        {`dolor sit amet consectetur. Quis adipiscing purus egestas aliquam viverra mi. dolor sit amet consectetur. Quis adipiscing `}
      </h1>
    </div>
  </section>
)

export default BannerSecondary

