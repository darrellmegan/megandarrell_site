export default function Page() {
  return (
    <main className="min-h-screen bg-[#0A0A0A] text-white">

      {/* HEADER */}
      <section className="max-w-7xl mx-auto px-8 py-15">

        <div className="mb-1">

          <div className="flex items-center gap-4 mb-6">

            <div className="w-16 h-[2px] bg-white/60" />

            <p className="uppercase tracking-[0.35em] text-sm text-gray-500">
              Research Team
            </p>

          </div>

          <h1 className="text-6xl md:text-7xl font-semibold leading-none tracking-tight">
            Meet
            <br />
            Our Team
          </h1>

        </div>

      </section>



      {/* TEAM */}
      <section className="max-w-7xl mx-auto px-8 pb-16">

        <div className="space-y-10">

          {/* SOPHIE */}
          <div className="bg-[#111111] border border-white/10 rounded-none p-12">

            <div className="flex flex-col md:flex-row gap-10">

              <img
                src="/molholm.jpg"
                alt="Sophie Molholm"
                className="w-48 h-48 rounded-full object-cover border border-white/10"
              />

              <div className="flex-1">

                <p className="uppercase tracking-[0.3em] text-sm text-gray-500 mb-6">
                  Professor<br />Albert Einstein College of Medicine
                </p>

                <h2 className="text-5xl font-semibold tracking-tight mb-8">
                  Sophie Molholm
                </h2>

                <p className="text-xl text-gray-300 leading-relaxed mb-10 max-w-4xl">
                  Professor and Director of the Rose F. Kennedy Intellectual and 
                  Developmental Disabilities Research Center at Albert Einstein College 
                  of Medicine, Dr. Sophie Molholm is a leading cognitive neuroscientist 
                  whose research investigates multisensory integration  
                  and the neural dynamics underlying neurodevelopmental disorders, 
                  with a particular focus on autism spectrum disorder.
                </p>

                <a
                  href="https://einsteinmed.edu/faculty/12028/sophie-molholm"
                  target="_blank"
                  className="border border-white/10 px-8 py-4 rounded-full hover:border-white hover:bg-white hover:text-black transition"
                >
                  View Profile
                </a>

              </div>

            </div>

          </div>



          {/* FOXE */}
          <div className="bg-[#111111] border border-white/10 rounded-none p-12">

            <div className="flex flex-col md:flex-row gap-10">

              <img
                src="/foxe.jpg"
                alt="John J. Foxe"
                className="w-48 h-48 rounded-full object-cover border border-white/10"
              />

              <div className="flex-1">

                <p className="uppercase tracking-[0.3em] text-sm text-gray-500 mb-6">
                  Professor<br />University of Rochester 
                </p>

                <h2 className="text-5xl font-semibold tracking-tight mb-8">
                  John J. Foxe
                </h2>

                <p className="text-xl text-gray-300 leading-relaxed mb-10 max-w-4xl">
                  Professor and Kilian J. and Caroline F. Schmitt Chair in Neuroscience 
                  in the Department of Neuroscience at the University of Rochester School 
                  of Medicine & Dentistry, Dr. John J. Foxe is an internationally 
                  recognized cognitive neuroscientist whose research focuses on 
                  sensory processing, selective attention, multisensory integration, 
                  and neurodevelopmental disorders.
                </p>

                <a
                  href="https://www.urmc.rochester.edu/people/112360965-john-j-foxe"
                  target="_blank"
                  className="border border-white/10 px-8 py-4 rounded-full hover:border-white hover:bg-white hover:text-black transition"
                >
                  View Profile
                </a>

              </div>

            </div>

          </div>



          {/* THEO */}
          <div className="bg-[#111111] border border-white/10 rounded-none p-12">

            <div className="flex flex-col md:flex-row gap-10">

              <img
                src="/vanneau.jpg"
                alt="Theo Vanneau"
                className="w-48 h-48 rounded-full object-cover border border-white/10"
              />

              <div className="flex-1">

                <p className="uppercase tracking-[0.3em] text-sm text-gray-500 mb-6">
                  Postdoctoral Researcher<br />Albert Einstein College of Medicine
                </p>

                <h2 className="text-5xl font-semibold tracking-tight mb-8">
                  Theo Vanneau
                </h2>

                <p className="text-xl text-gray-300 leading-relaxed max-w-4xl">
                  Theo leads projects examining neural oscillations
                  and electrophysiological markers
                  of cognitive processing.
                </p>

              </div>

            </div>

          </div>



          {/* CHLOE */}
          <div className="bg-[#111111] border border-white/10 rounded-none p-12">

            <div className="flex flex-col md:flex-row gap-10">

              <img
                src="/brittenham.png"
                alt="Chloe Brittenham"
                className="w-48 h-48 rounded-full object-cover border border-white/10"
              />

              <div className="flex-1">

                <p className="uppercase tracking-[0.3em] text-sm text-gray-500 mb-6">
                  Postdoctoral Researcher<br />Albert Einstein College of Medicine
                </p>

                <h2 className="text-5xl font-semibold tracking-tight mb-8">
                  Chloe Brittenham
                </h2>

                <p className="text-xl text-gray-300 leading-relaxed max-w-4xl">
                  Chloe leads multimodal paradigms integrating
                  pupillometry with EEG and behavioral measures to identify
                  neural correlates of cognitive processing in autism spectrum disorder.
                </p>

              </div>

            </div>

          </div>



          {/* MEGAN */}
          <div className="bg-[#111111] border border-white/10 rounded-none p-12">

            <div className="flex flex-col md:flex-row gap-10">

              <img
                src="/headshot.jpg"
                alt="Megan Darrell"
                className="w-48 h-48 rounded-full object-cover border border-white/10"
              />

              <div className="flex-1">

                <p className="uppercase tracking-[0.3em] text-sm text-gray-500 mb-6">
                  MD-PhD Candidate<br />Albert Einstein College of Medicine
                </p>

                <h2 className="text-5xl font-semibold tracking-tight mb-8">
                  Megan Darrell
                </h2>

                <p className="text-xl text-gray-300 leading-relaxed max-w-4xl">
                  Megan’s work focuses on neural oscillations,
                  selective attention, autism spectrum disorder,
                  and computational neuroscience using high-density EEG,
                  machine learning, and eye-tracking approaches.
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>

    </main>
  )
}