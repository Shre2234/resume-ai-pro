import Navbar from "../../components/layout/Navbar";
import Hero from "../../components/layout/Hero";
import Trusted from "../../components/layout/Trusted";
import Features from "../../components/layout/Features";
import HowItWorks from "../../components/layout/HowItWorks";
import Footer from "../../components/layout/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Trusted />
      <Features />
      <HowItWorks />
      <Footer />
    </>
  );
}