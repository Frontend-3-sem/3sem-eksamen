"use client";

import LogoXL from "../general/LogoXL";
import Button from "../general/Button";
import Link from "next/link";
import { useEffect, useState } from "react";
import Image from "next/image";

const heroImages = [
  { url: "/assets/bg/header_bg_1.jpg", alt: "header 1" },
  { url: "/assets/bg/header_bg_2.jpg", alt: "header 2" },
];

function Hero() {
  const [heroImage, setHeroImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setHeroImage((prevImg) => (prevImg + 1) % heroImages.length);
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <div className="flex relative justify-center h-[80vh] overflow-hidden items-center bg-background">
        <div className="absolute">
          <Image
            key={heroImages[heroImage].url}
            src={heroImages[heroImage].url}
            alt={heroImages[heroImage].alt}
            width={1920}
            height={920}
          />
        </div>
        <div className="absolute inset-0 bg-background/60"></div>
        <div className="relative z-10 flex flex-col items-center">
          <LogoXL />
          <div className="flex mt-5 gap-5">
            <Link href="events">
              <Button variant="secondary" type="" className="">
                View Events
              </Button>
            </Link>
            <Link href="booking">
              <Button variant="gradient" type="" className="">
                Book table
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

export default Hero;
