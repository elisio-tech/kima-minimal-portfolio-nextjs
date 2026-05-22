import About from "@/components/About";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Service from "@/components/Service";
import Stack from "@/components/Stack";
import React from "react";

export default function page() {
  return (
    <main className="">
      <Hero />
      <About />
      <Service />
      <Experience />
      <Stack />
      <Footer />
    </main>
  );
}
