import {Hero, Projects, About} from "@/fragments/home";

export default function Home() {
  return (
    <main className="flex-col z-2 overflow-x-clip bg-black text-white">
      <Hero />
      <Projects />
      <About />
      <span className="pb-[100vh] w-full pointer-events-none h-272"/>
    </main>
  );
}
