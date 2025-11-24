import { motion } from 'framer-motion'
import Image from 'next/image'

import styles from '../../styles/landing-page.module.css'

const BackgroundGraphics = () => (
  <>
    <div className={styles.wrapperBgGraphic}>
      <motion.div
        animate={{ y: [0, -20, 0], rotate: [0, 2, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
      >
        <Image className={styles.bgGraphicIcon} width={1811.9} height={1726.5} sizes="100vw" alt="" src="/Bg-Graphic@2x.png" />
      </motion.div>
    </div>
    <div className={styles.landingPageWrapperBgGraphic}>
      <motion.div
        animate={{ y: [0, 30, 0], rotate: [0, -1, 0] }}
        transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
      >
        <Image className={styles.landingPageBgGraphicIcon} width={1920.9} height={3118.9} sizes="100vw" alt="" src="/Bg-Graphic1@2x.png" />
      </motion.div>
    </div>
  </>
)

export default BackgroundGraphics

