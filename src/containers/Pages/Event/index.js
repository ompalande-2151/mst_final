import React from "react";
import HeroSection from "../../../components/Event/HeroSection";
import RecentEvents from "../../../components/Event/RecentEvents";
import AllEvents from "../../../components/Event/AllEvents";

const Event = () => {
  return (
    <div>
      <HeroSection />
      <RecentEvents />
      <AllEvents />
    </div>
  );
};

export default Event;
