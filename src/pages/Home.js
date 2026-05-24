import React from "react";
import Hero from "../components/Hero";
import Features from "../components/Features";
import SportsGrid from "../components/SportsGrid";
import Testimonials from "../components/Testimonials";
import CTABanner from "../components/CTABanner";

const Home = () => {
  return (
    <div>
      <Hero />
      <Features />
      <SportsGrid />
      <Testimonials />
      <CTABanner />
    </div>
  );
};

export default Home;
