import Image from "next/image";
import Header from "@/components/header";
import Hero from "@/components/hero";
import Footer from "@/components/footer";
import Solutions from "@/components/solutions";
import Aboutus from "@/components/aboutus";
import Blog from "@/components/blog";
import Testimonials from "@/components/testimonials";
export default function Home() {
  return (
    <div >
      <Header />
      <Hero />
      <Solutions />
      <Blog />
      <Testimonials />
      <Aboutus />
      <Footer />
    </div>
  );
}
