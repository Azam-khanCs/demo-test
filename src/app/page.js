import Carousel from "./components/Carousel";
import Divider from "./components/Divider";
import HeroSection from "./components/HeroSection";
import YourSetappjourney from "./components/YourSetappjourney";

export default function Home() {
  return (
    <div className="flex flex-col gap-25 min-h-screen w-full items-center justify-center">
      <HeroSection />

      <Divider mt="mt-0" mb="mb-0" bg="bg-[#E5E5E5]" />

      <YourSetappjourney />

      <Divider mt="mt-0" mb="mb-0" bg="bg-[#E5E5E5]" />

      <Carousel />
    </div>
  );
}
