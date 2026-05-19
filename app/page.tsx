import About from "@/components/About";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Service from "@/components/Service";
import React from "react";

export default function page() {
  return (
    <main className="">
      <Hero />
      <About />
      <Service />
      <Footer />
    </main>
  );
}
