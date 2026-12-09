import { Hero } from "@/components/sections/hero";
import { Contributions } from "@/components/sections/contributions";
import { Experience } from "@/components/sections/experience";
import { Projects } from "@/components/sections/projects";
import { Notes } from "@/components/sections/notes";
import { PixelTrail } from "@/components/pixel/pixel-trail";

export default function Home() {
  return (
    <>
      <Hero />
      <Contributions />
      <Experience />
      <Projects />
      <Notes />
      <PixelTrail />
    </>
  );
}
