export default function Page() {
  return (

    <main className="min-h-screen bg-[#0A0A0A] text-white">
    {/* NAVBAR */}
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-[#0A0A0A]/80 border-b border-white/5">

    <div className="max-w-7xl mx-auto px-8 py-5 flex items-center justify-between">

        {/* LEFT */}
        <a
        href="/"
        className="group flex items-center gap-3 text-sm text-white hover:text-zinc-300 transition"
        >

        <span className="text-lg group-hover:-translate-x-1 transition">
            ←
        </span>

        Back to Home

        </a>



        {/* RIGHT */}
        <div className="hidden md:flex items-center gap-8 text-sm text-zinc-500">

        <a href="/#research" className="hover:text-white transition">
            Research
        </a>

        <a href="/#experience" className="hover:text-white transition">
            Experience
        </a>

        <a href="/#clinical" className="hover:text-white transition">
            Clinical
        </a>

        <a href="/#teaching" className="hover:text-white transition">
            Teaching
        </a>

        <a href="/#leadership" className="hover:text-white transition">
            Leadership
        </a>

        <a href="/#awards" className="hover:text-white transition">
            Awards
        </a>

        </div>

    </div>

    </nav>
      {/* HERO */}
      <section className="max-w-7xl mx-auto px-8 py-8">

        <p className="uppercase tracking-[0.35em] text-sm text-gray-500 mb-6">
          Research Focus
        </p>

        <h1 className="text-6xl md:text-7xl font-semibold tracking-tight leading-none mb-8">
          Visuospatial Attention
        </h1>

        <p className="text-2xl text-gray-400 leading-relaxed max-w-5xl">
          Investigating how neural oscillations coordinate selective attention,
          sensory gain, and direction-specific attentional control using
          high-density EEG, eye-tracking, pupillometry,
          and computational neuroscience approaches.
        </p>

      </section>



      {/* TEAM LINK */}
      <section className="max-w-7xl mx-auto px-8 pb-28">

        <a
          href="/team"
          className="group border-t border-b border-white/10 py-12 flex items-center justify-between hover:bg-[#111111] transition"
        >

          <div>

            <p className="uppercase tracking-[0.35em] text-sm text-gray-500 mb-4">
              Cognitive Neurophysiology Laboratory
            </p>

            <h2 className="text-4xl md:text-5xl font-semibold tracking-tight group-hover:text-gray-300 transition">
              MEET OUR TEAM
            </h2>

          </div>

          <p className="text-5xl text-gray-600 group-hover:text-white transition">
            →
          </p>

        </a>

      </section>



      {/* FEATURED PUBLICATIONS */}
      <section className="max-w-7xl mx-auto px-8 pb-32">

        <h2 className="text-4xl font-semibold mb-14">
          Featured Publications
        </h2>

        <div className="space-y-10">



          {/* PAPER */}
          <div className="border border-white/10 bg-[#111111] p-12 hover:border-white/20 transition">

            <p className="uppercase tracking-[0.25em] text-xs text-gray-500 mb-5">
              Biorxiv • 2026
            </p>

            <h3 className="text-4xl font-semibold leading-tight mb-6 max-w-6xl">
              Frontal theta phase modulates asymmetric posterior neural mechanisms of spatial attention
            </h3>

            <p className="text-gray-400 text-lg mb-10">
              Darrell M, Vanneau T, Brittenham C, Foxe JJ, Molholm S
            </p>

            <p className="text-xl text-gray-300 leading-relaxed max-w-5xl mb-12">
              This work demonstrates that frontal theta phase dynamically
              coordinates posterior sensory mechanisms during visuospatial attention,
              revealing distinct direction-specific neural cascades underlying
              leftward and rightward attentional control. Specifically,
              leftward attention recruited slower frontal theta dynamics that coordinated
              posterior alpha modulation and sensory gain mechanisms,
              whereas rightward attention relied on faster theta activity
              coupled primarily to early sensory responses. These findings reveal
              asymmetric oscillatory control mechanisms underlying selective attention
              and provide novel insight into the neural basis of pseudoneglect.
            </p>

            <a
              href="https://pubmed.ncbi.nlm.nih.gov/41929102/"
              target="_blank"
              className="inline-flex items-center gap-3 text-lg text-gray-400 hover:text-white transition"
            >
              View Publication
              <span className="text-2xl">↗</span>
            </a>

          </div>

        </div>

      </section>

    </main>
  )
}