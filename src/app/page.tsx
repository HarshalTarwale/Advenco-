import Navbar from "@/components/Navbar";
import HeroSlider from "@/components/HeroSlider";
import WhyChooseUs from "@/components/WhyChooseUs";
import OurProcess from "@/components/OurProcess";
import MadeToMeasure from "@/components/MadeToMeasure";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import ProductGallery from "@/components/ProductGallery";
import CustomerFeedback from "@/components/CustomerFeedback";

export default function HomePage() {
  return <><Navbar /><HeroSlider /><MadeToMeasure /><WhyChooseUs /><OurProcess /><ProductGallery /><CustomerFeedback /><ContactSection /><Footer /></>;
}
