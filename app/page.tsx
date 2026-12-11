"use client";
import { useState, useRef, useEffect } from "react";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import AboutSpecialist from "@/components/AboutSpecialist";
import BeforeAfter from "@/components/BeforeAfter";
import Reviews from "@/components/Reviews";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import Booking from "@/components/Booking";
import { consultation } from "@/data/content";

export default function Home() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [visit, setVisit] = useState<{ title: string; key: number }>({
    title: consultation.title,
    key: 0,
  });
  const [tab, setTab] = useState("single");
  function book(title = consultation.title) {
    setVisit((v) => ({ title, key: v.key + 1 }));
  }
  useEffect(() => {
    if (visit.key && !dialog.current?.open) dialog.current?.showModal();
  }, [visit]);
  function showPackages() {
    setTab("packs");
    document.getElementById("services")?.scrollIntoView();
  }
  useEffect(() => {
    function handleSection() {
      if (location.hash === "#pricing") showPackages();
      if (location.hash === "#first-visit") {
        const first = document.getElementById(
          "first-visit",
        ) as HTMLDetailsElement | null;
        if (first) first.open = true;
      }
    }
    handleSection();
    window.addEventListener("hashchange", handleSection);
    return () => window.removeEventListener("hashchange", handleSection);
  }, []);
  return (
    <>
      <main>
        <span className="alias" id="hero-section" />
        <Hero book={book} showPackages={showPackages} />
        <span className="alias" id="pricing" />
        <Services book={book} tab={tab} setTab={setTab} />
        <AboutSpecialist />
        <BeforeAfter />
        <Reviews />
        <FAQ />
      </main>
      <div id="contact">
        <Footer book={() => book()} />
      </div>
      <Booking key={visit.key} dialog={dialog} initial={visit.title} />
    </>
  );
}
