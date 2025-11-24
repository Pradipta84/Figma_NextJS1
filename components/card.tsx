import type { NextPage } from 'next';
import Image from "next/image";

export type CardType = {
  className?: string;
  frame20: string;
}

const Card: NextPage<CardType> = ({ className = "", frame20 }) => {
  return (
    <div className={`bg-white rounded-xl border border-neutral-200 overflow-hidden flex flex-col hover:shadow-lg transition-shadow duration-300 ${className}`}>
      <div className="w-full relative h-[240px]">
        <Image
          className="object-cover"
          fill
          alt=""
          src={frame20}
        />
      </div>
      <div className="p-8 flex flex-col gap-4">
        <h3 className="text-xl font-bold text-brand-midnight">Lorem ipsum dolor sit amet consectetur.</h3>
        <p className="text-neutral-600 leading-relaxed">
          Lorem ipsum dolor sit amet consectetur. Nunc gravida consequat faucibus cursus nisi. Nunc montes molestie a vitae vulputate. Phasellus in pulvinar et vitae. Mi eget lectus nec et. Libero iaculis diam nam mauris a eget. Quam nibh rhoncus rhoncus enim venenatis bibendum.
        </p>
        <div className="mt-4 flex flex-col items-start gap-1">
          <button className="text-brand-primary font-bold text-lg hover:text-brand-secondary transition-colors">
            Learn More
          </button>
          <div className="w-12 h-0.5 bg-brand-primary"></div>
        </div>
      </div>
    </div>
  );
};

export default Card;
