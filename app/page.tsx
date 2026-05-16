import Navbar from "@/app/components/Navbar";
import Hero from "@/app/components/Hero";
import About from "@/app/components/About";
import Programs from "@/app/components/Programs";
import Strengths from "@/app/components/Strengths";
import Campus from "@/app/components/Campus";
import Testimonials from "@/app/components/Testimonials";
import CTA from "@/app/components/CTA";
import Footer from "@/app/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <Programs />
      <Strengths />
      <Campus />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  );
}
