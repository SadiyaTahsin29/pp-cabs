import { useState } from "react";
import Header from "../components/Header";
import Hero from "../components/Hero";
import TopPicks from "../components/TopPicks";
import Booking from "../components/Booking";
// import Tours from "../components/Tours";
import Why from "../components/Why";
import Reviews from "../components/Reviews";
import Footer from "../components/Footer";

function Home() {
  const [place, setPlace] = useState("");

  return (
    <>
      {/* <Header />
      <Hero />
      <Why />
      <TopPicks />
      {/* 🔥 FIXED */}
      {/* <Booking place={place} setPlace={setPlace} /> */}
      {/* <Tours place={place} setPlace={setPlace} /> */}
      {/* <Reviews />
      <Footer /> */} */
    </>
  );
}

export default Home;