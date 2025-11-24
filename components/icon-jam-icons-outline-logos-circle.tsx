import type { NextPage } from 'next';
import Image from "next/image";
import styles from './icon-jam-icons-outline-logos-circle.module.css';

export type IconJamIconsOutlineLogosCircleType = {
  className?: string;
  iconRight?: boolean;
  text?: string;
  iconLeft?: boolean;
}



const IconJamIconsOutlineLogosCircle: NextPage<IconJamIconsOutlineLogosCircleType> = ({ className="", iconRight=false, text="Research", iconLeft=false }) => {
  return (
    <div className={[styles.root, className].join(' ')}>
      {!!iconLeft && (<Image className={styles.iconJamIconsOutlineL} width={24} height={24} sizes="100vw" alt="" src="/icon-jam-icons-outline-logos-circle2.svg" />)}
      {!!text && (<div className={styles.textContainer}>
        <div className={styles.title}>{text}</div>
      </div>)}
      {!!iconRight && (<Image className={styles.iconJamIconsOutlineL} width={24} height={24} sizes="100vw" alt="" src="/icon-jam-icons-outline-logos-circle2.svg" />)}
    </div>);
};

export default IconJamIconsOutlineLogosCircle ;
