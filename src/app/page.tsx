import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import WhoWeAre from "@/components/WhoWeAre";
import OurServices from "@/components/OurServices";
import WhyChooseUs from "@/components/WhyChooseUs";
import VideoSection from "@/components/VideoSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar/>
      <div className="mx-auto px-4 lg:px-8 pt-6 pb-8">
        <Hero/>
      </div>
      <WhoWeAre/>
      <OurServices/>
      <WhyChooseUs/>
      <VideoSection/>
      <CTASection/>
      <Footer/>
    </div>
  )
}
