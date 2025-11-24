import type { NextPage } from 'next'


import PageLoader from '../components/PageLoader'
import AppPromoSection from '../components/landing/AppPromoSection'
import BackgroundGraphics from '../components/landing/BackgroundGraphics'
import BannerHighlight from '../components/landing/BannerHighlight'
import BannerSecondary from '../components/landing/BannerSecondary'
import BottomBackground from '../components/landing/BottomBackground'
import CalloutSection from '../components/landing/CalloutSection'
import CaseStudiesSection from '../components/landing/CaseStudiesSection'
import FaqSection from '../components/landing/FaqSection'
import FeatureSection from '../components/landing/FeatureSection'
import FooterSection from '../components/landing/FooterSection'
import GallerySection from '../components/landing/GallerySection'
import HeroSection from '../components/landing/HeroSection'
import LogoWallSection from '../components/landing/LogoWallSection'
import ModalSection from '../components/landing/ModalSection'
import Navbar from '../components/landing/Navbar'
import PrimaryCtaSection from '../components/landing/PrimaryCtaSection'
import ProcessSection from '../components/landing/ProcessSection'
import QuoteFormSection from '../components/landing/QuoteFormSection'
import ServicesSection from '../components/landing/ServicesSection'
import TestimonialsSection from '../components/landing/TestimonialsSection'
import StorySection from '../components/landing/StorySection'
import ToolsSection from '../components/landing/ToolsSection'
import styles from '../styles/landing-page.module.css'

const FRAME_COMPONENT_ITEMS: Record<string, never>[] = [{}, {}, {}]

const ICON_ITEMS = [
  { text: 'Research', iconRight: false, iconLeft: false },
  { text: 'Design', iconRight: false, iconLeft: false },
  { text: 'Development', iconRight: false, iconLeft: false },
]

const LandingPage: NextPage = () => {


  return (
    <div className={styles.landingPage}>
      <PageLoader />
      <BackgroundGraphics />
      <Navbar />
      <HeroSection />
      <div id="services">
        <ServicesSection />
      </div>
      <div id="process">
        <ProcessSection items={FRAME_COMPONENT_ITEMS} />
      </div>
      <BannerHighlight />
      <LogoWallSection />
      <div id="work">
        <CaseStudiesSection />
      </div>
      <BannerSecondary />
      <div id="contact">
        <QuoteFormSection />
      </div>
      <AppPromoSection />
      <GallerySection />
      <FeatureSection />
      <TestimonialsSection />
      <ToolsSection items={ICON_ITEMS} />
      <CalloutSection />
      <ModalSection />
      <div id="about">
        <StorySection />
      </div>
      <FaqSection />
      <BottomBackground />
      <PrimaryCtaSection />
      <FooterSection />
    </div>
  )
}

export default LandingPage
