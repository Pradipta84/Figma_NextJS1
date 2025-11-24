import type { NextPage } from 'next';
import Image from "next/image";
import styles from './frame-component.module.css';

export type FrameComponentType = {
  className?: string;
}



const FrameComponent: NextPage<FrameComponentType> = ({ className="" }) => {
  return (
    <div className={[styles.sureDriveAssistFinalLogo0Parent, className].join(' ')}>
      <Image className={styles.sureDriveAssistFinalLogo0Icon} loading="lazy" width={36} height={38.5} sizes="100vw" alt="" src="/Sure-Drive-Assist-final-logo-01-3@2x.png" />
      <div className={styles.loremIpsumDolorSitAmetConParent}>
        <h3 className={styles.loremIpsumDolor}>Lorem ipsum dolor sit amet consectetur. Volutpat hac morbi egestas.</h3>
        <div className={styles.sureDriveAssistFinalLogo0ParentLoremIpsumDolor}>Lorem ipsum dolor sit amet consectetur. Eros egestas et arcu eu non viverra. Risus quam mattis senectus vitae interdum odio ornare gravida vestibulum. Donec turpis nulla felis mauris eu donec. Ipsum sit ut tortor.</div>
      </div>
    </div>);
};

export default FrameComponent ;
