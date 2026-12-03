import Hero from "./components/frontpage/HeroLayout";
import Welcome from "./components/frontpage/Welcome";
import Featured from "./components/frontpage/Featured";
import People from "./components/frontpage/People";
import Newsletter from "./components/frontpage/Newsletter";
import GalleryCard from "./components/frontpage/Gallery";
import LatestVideo from "./components/frontpage/LatestVideo";
import Header from "./components/general/Header";
import AudioPlayer from "./components/frontpage/audio/AudioPlayer";
import { Suspense } from "react";

export default function Home() {
  return (
    <>
      <Hero />
      <Header />
      <Welcome />
      <Featured />
      <Suspense fallback={<p>Loading gallery...</p>}>
        <GalleryCard />
      </Suspense>
      <AudioPlayer />
      <LatestVideo />
      <People />
      <Newsletter />
    </>
  );
}
