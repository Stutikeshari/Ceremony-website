"use client";

import { useRef, useState } from "react";
import EnvelopeIntro from "@/components/EnvelopeIntro";
import RosePetals from "@/components/RosePetals";
import MusicToggle from "@/components/MusicToggle";
import Hero from "@/components/Hero";
import Couple from "@/components/Couple";
import Countdown from "@/components/Countdown";
import Gallery from "@/components/Gallery";
import Family from "@/components/Family";
import Venue from "@/components/Venue";
import RSVP from "@/components/RSVP";
import Footer, { NavBar } from "@/components/Footer";

export default function Home() {
  const [opened, setOpened] = useState(false);
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef(null);

  const handleOpen = () => {
    setOpened(true);
    setPlaying(true);
    // Attempt autoplay after user interaction (seal click counts as gesture)
    setTimeout(() => {
      audioRef.current?.play().catch(() => setPlaying(false));
    }, 100);
  };

  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (playing) {
      audioRef.current.pause();
      setPlaying(false);
    } else {
      audioRef.current.play().catch(() => {});
      setPlaying(true);
    }
  };

  return (
    <main className="relative">
      <audio ref={audioRef} loop preload="auto">
        <source src="/music/background.mp3" type="audio/mpeg" />
      </audio>

      <EnvelopeIntro onOpen={handleOpen} />

      <RosePetals count={20} />

      {opened && (
        <>
          <NavBar />
          <MusicToggle playing={playing} onToggle={toggleMusic} />
          <Hero />
          <Couple />
          <Countdown />
          <Gallery />
          <Family />
          <Venue />
          <RSVP />
          <Footer />
        </>
      )}
    </main>
  );
}
