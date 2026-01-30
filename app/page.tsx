import Image from "next/image";
import Hero from "./components/hero";
import About from "./components/about";
import Skills from "./components/skills";
import Projects from "./components/projects";
import Contacts from "./components/contacts";

export default function Home() {
  return (
    <div>
      <Hero/>
      <About />
      <Skills />
      <Projects />
      <Contacts />
    </div>

  );
}
