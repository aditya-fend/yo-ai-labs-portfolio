import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { Skills } from "@/components/site/Skills";
import { Projects } from "@/components/site/Projects";
import { Lab } from "@/components/site/Lab";
import { DebugCase } from "@/components/site/DebugCase";
import { DesignStudy } from "@/components/site/DesignStudy";
import { Visual } from "@/components/site/Visual";
import { VisualStudy } from "@/components/site/VisualStudy";
import { TaskBrief } from "@/components/site/TaskBrief";
import { FlowDemo } from "@/components/site/FlowDemo";
import { Contact } from "@/components/site/Contact";
import { CursorTrail } from "@/components/site/CursorTrail";
import { MotionProvider } from "@/components/site/MotionProvider";

export default function Home() {
  return (
    <>
      <CursorTrail />
      <MotionProvider />
      <Nav />
      <main id="main" className="flex-1">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Lab />
        <DebugCase />
        <DesignStudy />
        <Visual />
        <VisualStudy />
        <TaskBrief />
        <FlowDemo />
        <Contact />
      </main>
    </>
  );
}
