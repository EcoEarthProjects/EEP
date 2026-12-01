import { MotionConfig } from "motion/react";
import { Header } from "./components/Header";
import { Hero } from "./sections/Hero";
import { Statement } from "./sections/Statement";
import { Services } from "./sections/Services";
import { Protection } from "./sections/Protection";
import { ProtectedTrees } from "./sections/ProtectedTrees";
import { Process } from "./sections/Process";
import { Clients } from "./sections/Clients";
import { Faq } from "./sections/Faq";
import { Contact } from "./sections/Contact";
import { Footer } from "./sections/Footer";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Header />
      <main>
        <Hero />
        <Statement />
        <Services />
        <Protection />
        <ProtectedTrees />
        <Process />
        <Clients />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}
