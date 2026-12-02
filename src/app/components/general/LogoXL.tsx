// Utils

// Next
import Image from "next/image";

// Components

const LogoXL = () => {
  return (
    <>
      <div className="flex flex-col items-center mx-auto">
        <Image
          width={500}
          height={500}
          src="/logoxl.svg"
          alt="Nightclub Logo"
          loading="eager"
          className="h-auto w-70 sm:w-90 md:w-115 lg:w-140 xl:w-170 2xl:w-190"
        ></Image>
        <Image
          width={500}
          height={500}
          src="/assets/bottom_line.png"
          alt="Neon pink line"
          loading="eager"
          className="h-auto w-70 sm:w-90 md:w-115 lg:w-140 xl:w-170 2xl:w-190 mt-2"
        ></Image>
      </div>
    </>
  );
};

export default LogoXL;
