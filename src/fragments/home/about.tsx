export default function About() {
  return (
    <section className="relative w-full px-32 py-64 text-6xl flex flex-col lg:flex-row items-stretch justify-between">
      <div className="absolute w-full h-full top-0 left-0">
        <span className="bg-radial from-flamingo/20 to-flamingo/30 h-full w-full absolute top-1/2 left-1/2 -translate-1/2" />
        <span className="bg-radial from-black/0 to-black/80 h-full w-full absolute top-1/2 left-1/2 -translate-1/2" />
        <span className="absolute w-full h-full top-0 left-0 pointer-events-none backdrop-blur-2xl" />
      </div>
      <div className="flex flex-col items-start justify-center gap-4 relative">
        <h2 className="font-bold font-tik-tok-sans uppercase font-stretch-extra-expanded">
          ABOUT ME
        </h2>
        <p className="text-5xl font-thin tracking-wide">
          Software Systems Engineering graduate with a passion for web and
          mobile development. My design process focuses on UI/UX as well as
          interaction design. With over 5 years of experience and a growing
          passion for backend development, I excel in team environments,
          identifying improvement opportunities, and building scalable and
          optimized solutions tailored to each client.
        </p>
      </div>
    </section>
  );
}
