import Hero from "@/components/Hero";
import PropertyGrid from "@/components/PropertyGrid";
import Stats from "@/components/Stats";

export default function Home() {
  return (
    <>
      <Hero />
      <PropertyGrid />
      <Stats />

      {/* Featured Video Section Mockup */}
      <section className="py-20 bg-background px-4 md:px-10 border-t border-border">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative h-[400px] rounded-3xl overflow-hidden shadow-2xl group cursor-pointer">
              <img
                src="/images/3733-W-133rd-St.png"
                alt="Property Tour"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <div className="w-20 h-20 bg-primary/90 rounded-full flex items-center justify-center text-white pl-1 shadow-glow group-hover:scale-110 transition-transform">
                  <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-primary font-bold tracking-widest text-sm uppercase mb-3">Featured Property</h3>
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Virtual Tour: <span className="text-primary italic">3733 W 133rd St</span></h2>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                Take a closer look at our latest renovation project. We've transformed this property from the ground up, ensuring every detail meets our high standards of quality and design.
              </p>
              <ul className="space-y-4 mb-10">
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-primary rounded-full"></span>
                  <span className="font-medium text-white">Complete Interior Modernization</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-primary rounded-full"></span>
                  <span className="font-medium text-white">Enhanced Energy Efficiency</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-primary rounded-full"></span>
                  <span className="font-medium text-white">Premium Curated Finishes</span>
                </li>
              </ul>
              <button className="bg-primary text-primary-foreground font-bold px-8 py-4 rounded-full hover:bg-primary/90 transition-all shadow-lg hover:shadow-primary/20">
                Take A Tour Now!
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Projects in Progress Grid */}
      <section className="py-20 bg-secondary/30 px-4 md:px-10">
        <div className="container mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Current <span className="text-primary italic">Renovations</span></h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Transparency is key to our investor relationships. Watch as we transform these properties in real-time.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 container mx-auto">
          {[
            { name: "Shadeland Ave", img: "/images/12005-Shadeland.png" },
            { name: "Gallup Ave", img: "/images/Gallup-Ave.png" },
            { name: "Mountview Ave", img: "/images/Mountview-Ave.png" }
          ].map((project, i) => (
            <div key={i} className="group relative overflow-hidden rounded-2xl aspect-video shadow-lg">
              <img src={project.img} alt={project.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-6">
                <h4 className="text-xl font-bold text-white">{project.name}</h4>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
