import Header from "@/components/Header";
import { navlinks } from '../data/header'
import Hero from "@/components/Hero";
import PopularDishes from "@/components/Popular-Dishes";
import About from "@/components/About";
import MenuItems from "@/components/MenuItems";
import Testimonials from "@/components/Testimonials";
import ContactUs from "@/components/ContactUs";
import Offers from "@/components/Offers";
import Footer from "@/components/Footer";
import { footericons, footerlinks } from "@/data/footer";


export default function Home() {
  return (
    <>
      <Header navlinks={navlinks} />
      <Hero/>
      <PopularDishes/>
      <About/>
      <Testimonials/>
      <MenuItems/>
      <ContactUs/>
      <Offers/>
      <Footer footerlinks={footerlinks} footericons={footericons}/>
    </>
  );
}
