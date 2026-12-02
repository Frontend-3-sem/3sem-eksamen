import LogoXL from "./components/general/LogoXL";
import Welcome from "./components/frontpage/Welcome";
import Featured from "./components/frontpage/Featured";
import People from "./components/frontpage/People";
import Newsletter from "./components/frontpage/Newsletter";
import GalleryCard from "./components/frontpage/Gallery";
import LatestVideo from "./components/frontpage/LatestVideo";
import AudioPlayer from "./components/frontpage/audio/AudioPlayer";

export default function Home() {
  return (
    <>
      <h1>Hej verden</h1>
      <AudioPlayer />
      <LogoXL />
      <Welcome />
      <Featured />
      <GalleryCard />
      <LatestVideo />
      <People />
      <Newsletter />
    </>
  );
}
