"use client";

// Utils

// Next
import { motion } from "motion/react";
import Image from "next/image";

// Components
import SectionGeneral from "../general/SectionGeneral";
import { Corners } from "../general/Corners";

const images = [
  {
    src: "/assets/content-img/thumb1.jpg",
    alt: "Restaurant table",
    title: "Night club",
    text: "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable.",
    icon: "/assets/icon/dancingIcon.svg",
    iconAlt: "Dancing logo",
  },
  {
    src: "/assets/content-img/reastaurant_1.jpg",
    alt: "Two plates of food",
    title: "Restaurant",
    text: "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution.",
    icon: "/assets/icon/restaurantIcon.svg",
    iconAlt: "Restaurant icon",
  },
  {
    src: "/assets/content-img/thumb2.jpg",
    alt: "Woman with a drink at the bar",
    title: "Bar",
    text: "Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin.",
    icon: "/assets/icon/barIcon.svg",
    iconAlt: "Bar icon",
  },
];

function WelcomeHover({
  src,
  alt,
  title,
  text,
  icon,
  iconAlt,
}: {
  src: string;
  alt: string;
  title: string;
  text: string;
  icon: string;
  iconAlt: string;
}) {
  return (
    <motion.section
      className="group relative overflow-hidden"
      initial="rest"
      animate="rest"
      whileHover="hover"
    >
      <Image src={src} width={458} height={573} alt={alt} />
      <motion.div
        className="absolute inset-0 bg-background z-0"
        variants={{
          rest: { opacity: 0 },
          hover: { opacity: 1 },
        }}
        transition={{ duration: 0.4 }}
      ></motion.div>
      <motion.span
        className="absolute inset-0 border-accent1 border-y-2 z-10"
        variants={{ rest: { opacity: 0 }, hover: { opacity: 1 } }}
        transition={{ duration: 0.8 }}
      >
        <Corners />
      </motion.span>

      <motion.div
        className="absolute inset-0 flex flex-col items-center justify-center z-20 "
        variants={{ rest: { opacity: 0 }, hover: { opacity: 1, scale: 1.1 } }}
        transition={{ duration: 0.5, ease: "easeIn" }}
      >
        <Image
          src={icon}
          width={200}
          height={250}
          alt={iconAlt}
          className="shrink-0 border-2 border-accent1 rounded-xs aspect-square size-14 mb-5 text-accent1 py-3"
        />

        <p className="text-text text-center uppercase">{title}</p>
        <motion.p
          className="text-xs text-center font-light max-w-64 text-balance mt-5"
          variants={{
            rest: { x: 100 },
            hover: { x: 0 },
          }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {text}
        </motion.p>
      </motion.div>
    </motion.section>
  );
}

function WelcomeCard() {
  return (
    <SectionGeneral title="Welcome in nightclub">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 place-items-center max-w-5xl mx-auto">
        {images.map((img) => (
          <WelcomeHover
            key={img.src}
            src={img.src}
            alt={img.alt}
            title={img.title}
            text={img.text}
            icon={img.icon}
            iconAlt={img.iconAlt}
          />
        ))}
      </div>
    </SectionGeneral>
  );
}

export default WelcomeCard;
