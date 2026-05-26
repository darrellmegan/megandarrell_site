export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white font-sans">

      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 backdrop-blur-md bg-black/80 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-8 py-6 flex justify-between items-center">

          <h1 className="text-sm tracking-[0.22em] font-medium">
            MEGAN DARRELL
          </h1>

          <div className="hidden md:flex gap-8 text-sm text-zinc-500">

            <a href="#research" className="hover:text-white transition">
              Research
            </a>

            <a href="#experience" className="hover:text-white transition">
              Experience
            </a>

            <a href="#clinical" className="hover:text-white transition">
              Clinical
            </a>

            <a href="#teaching" className="hover:text-white transition">
              Teaching
            </a>

            <a href="#leadership" className="hover:text-white transition">
              Leadership
            </a>

            <a href="#awards" className="hover:text-white transition">
              Awards
            </a>

          </div>

        </div>
      </nav>



      {/* HERO */}
      <section className="max-w-7xl mx-auto px-8 pt-10 pb-16">

        <div className="flex flex-col md:flex-row items-center gap-8">

          {/* HEADSHOT */}
          <img
            src="/headshot.jpg"
            alt="Megan Darrell"
            className="w-36 h-40 sm:w-52 sm:h-56 object-cover rounded-full border border-white/10"
          />



          {/* HERO TEXT */}
          <div className="max-w-4xl">

            <p className="uppercase tracking-[0.18em] text-sm text-zinc-500 mb-5">
              MD–PhD Candidate
            </p>

            <h1 className="text-4xl sm:text-6xl md:text-7xl font-semibold tracking-tight leading-none mb-6">
              Megan Darrell
            </h1>

            <p className="text-base sm:text-[18px] leading-6 text-zinc-300 max-w-3xl mb-10">
              Investigating neural dynamics of visuospatial attention,
              autism, and EEG biomarkers through computational neuroscience,
              high-density electrophysiology, and multimodal neurophysiology.
            </p>

            <div className="flex flex-wrap gap-4">

              <a
                href="#"
                className="bg-white text-black px-4 py-2 sm:px-7 sm:py-3 rounded-full hover:bg-zinc-200 transition"
              >
                Curriculum Vitae
              </a>

              <a
                href="https://scholar.google.com/citations?user=sAsGznkAAAAJ&hl=en"
                target="_blank"
                className="border border-white/10 px-4 py-2 sm:px-7 sm:py-3 rounded-full text-zinc-300 hover:border-white/30 hover:text-white transition"
              >
                Google Scholar
              </a>

              <a
                href="https://www.linkedin.com/in/megan-darrell-922b2617a"
                target="_blank"
                className="border border-white/10 px-4 py-2 sm:px-7 sm:py-3 rounded-full text-zinc-300 hover:border-white/30 hover:text-white transition"
              >
                LinkedIn
              </a>

            </div>

          </div>

        </div>

      </section>

      {/* INSTITUTIONS */}
      <section className="border-y border-white/5 bg-[#0d0d0d]">

        <div className="max-w-7xl mx-auto px-8">

          <div className="grid md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-white/5">

            {/* EINSTEIN */}
            <div className="py-10 px-6">

              <p className="text-xs uppercase tracking-[0.22em] text-zinc-600 mb-4">
                2022 — Present
              </p>

              <h3 className="text-xl font-medium mb-3 leading-snug">
                Albert Einstein COM
              </h3>

              <p className="text-sm uppercase tracking-[0.16em] text-zinc-500 mb-5">
                MD–PhD Candidate
              </p>

              <p className="text-sm text-zinc-500 leading-4">
                Investigating neural dynamics underlying cognition in children
                through computational neuroscience
                and multimodal electrophysiology.
              </p>

            </div>



            {/* NIH */}
            <div className="py-10 px-6">

              <p className="text-xs uppercase tracking-[0.22em] text-zinc-600 mb-4">
                2020 — 2022
              </p>

              <h3 className="text-xl font-medium mb-3 leading-snug">
                National Institutes of Health
              </h3>

              <p className="text-sm uppercase tracking-[0.16em] text-zinc-500 mb-5">
                Postbaccalaureate Researcher
              </p>

              <p className="text-sm text-zinc-500 leading-4">
                Conducted transcriptomic and immunological research in juvenile
                dermatomyositis using bulk and single-cell RNA sequencing approaches.
              </p>

            </div>



            {/* JAX */}
            <div className="py-10 px-6">

              <p className="text-xs uppercase tracking-[0.22em] text-zinc-600 mb-4">
                2019
              </p>

              <h3 className="text-xl font-medium mb-3 leading-snug">
                The Jackson Laboratory
              </h3>

              <p className="text-sm uppercase tracking-[0.16em] text-zinc-500 mb-5">
                Summer Research Fellow
              </p>

              <p className="text-sm text-zinc-500 leading-4">
                Developed deep learning–based computational pipelines for
                behavioral phenotyping and gait analysis in mouse models.
              </p>

            </div>



            {/* WHEATON */}
            <div className="py-10 px-6">

              <p className="text-xs uppercase tracking-[0.22em] text-zinc-600 mb-4">
                2017 — 2020
              </p>

              <h3 className="text-xl font-medium mb-3 leading-snug">
                Wheaton College, Massachussetts
              </h3>

              <p className="text-sm uppercase tracking-[0.16em] text-zinc-500 mb-5">
                Bachelor of Arts in Bioinformatics
              </p>

              <p className="text-sm text-zinc-500 leading-4">
                Bioinformatics major with chemistry minor, graduating magna cum laude
                while competing as an NCAA Division III women’s soccer student-athlete.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* RESEARCH FOCUS */}
      <section
        id="research"
        className="max-w-7xl mx-auto px-8 pb-16"
      >

        <div className="border-t border-white/5 pt-16">

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight mb-4">
            Research Focus
          </h2>


          <div className="grid md:grid-cols-3 gap-8">


            <a
              href="/research/autism-neurophysiology"
              className="group border border-white/5 p-8 hover:border-white/20 transition"
            >

              <h3 className="text-2xl font-medium mb-4 group-hover:text-white transition">
                Autism Neurophysiology
              </h3>

              <p className="text-zinc-400 leading-5">
                EEG biomarkers and neural mechanisms of sensory
                and attentional processing in autism spectrum disorder.
              </p>

            </a>



            <a
              href="/research/visuospatial-attention"
              className="group border border-white/5 p-8 hover:border-white/20 transition"
            >

              <h3 className="text-2xl font-medium mb-4 group-hover:text-white transition">
                Visuospatial Attention
              </h3>

              <p className="text-zinc-400 leading-5">
                Direction-specific neural mechanisms underlying
                selective attention and pseudoneglect.
              </p>

            </a>

             <a
              href="/research/neural-oscillations"
              className="group border border-white/5 p-8 hover:border-white/20 transition"
            >

              <h3 className="text-2xl font-medium mb-4 group-hover:text-white transition">
                Neural Oscillations
              </h3>

              <p className="text-zinc-400 leading-5">
                Investigating the neural oscillatory dynamics and cortical coordination 
                underlying cognition.
              </p>

            </a>

          </div>
                    {/* HERO BACKDROP BAR */}
          <div className="relative border-b border-white/5 bg-gradient-to-b from-white/[0.03] to-transparent">

            <div className="absolute inset-0 bg-[linear-gradient(to_right,transparent,rgba(255,255,255,0.1),transparent)]" />

            <div className="max-w-7xl mx-auto px-8 py-6 flex items-center justify-between">

              <div className="flex items-center gap-4">


                <p className="uppercase tracking-[0.22em] text-xs text-zinc-500">
                  Computational Neurophysiology
                </p>

              </div>

              <p className="text-xs tracking-[0.18em] uppercase text-zinc-600">
                Albert Einstein College of Medicine
              </p>

            </div>

          </div>

        </div>

      </section>



      {/* RESEARCH EXPERIENCE */}
      <section
        id="experience"
        className="max-w-7xl mx-auto px-8 pb-32"
      >

        <div className="border-t border-white/5 pt-16">

          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-4">
            Research Experience
          </h2>



          {/* CNL */}
          <section className="mb-8 border border-white/5 bg-[#111111] px-10 py-10">

            <div className="flex flex-col md:flex-row md:justify-between gap-6 mb-4">

              <div>

                <h3 className="text-3xl font-medium mb-2">
                  Cognitive Neurophysiology Laboratory
                </h3>

                <p className="text-zinc-400 mb-2">
                  Albert Einstein College of Medicine • Bronx, NY
                </p>

                <p className="uppercase tracking-[0.18em] text-xs text-zinc-500">
                  Thesis Research
                </p>

              </div>

              <p className="text-sm text-zinc-500">
                March 2024 — Present
              </p>

            </div>

            <p className="ml-4 border-l border-white/10 pl-6 text-[15px] leading-[1.3] text-zinc-500 max-w-4xl mb-6 italic">
              Processing and analyzing high-density EEG data to investigate
              neural mechanisms underlying autism spectrum disorder and
              visuospatial attention. Utilizing computational neuroscience,
              multimodal neurophysiology, and machine learning approaches
              to identify neural biomarkers and direction-specific attentional dynamics.
            </p>



            {/* PUBLICATIONS */}
            <div className="space-y-6 mb-7">

              <div>

                <a
                  href="https://pubmed.ncbi.nlm.nih.gov/41944072/"
                  target="_blank"
                  className="block text-[15px] leading-5 font-medium text-white hover:text-zinc-300 transition pl-4 -indent-2 max-w-3xl"
                >
                  Testing the auditory steady-state response (ASSR) to 40-Hz and 27-Hz click trains in
                  children with autism spectrum disorder and first-degree biological relatives:
                  An electroencephalographic (EEG) study
                </a>

                <p className="text-xs uppercase tracking-[0.14em] text-zinc-600 mt-2 pl-6 -indent-2">
                  Auditory • Autism Spectrum Disorder • E/I balance • EEG
                </p>

              </div>



              <div>

                <a
                  href="https://pubmed.ncbi.nlm.nih.gov/41929102/"
                  target="_blank"
                  className="block text-[15px] leading-5 font-medium text-white hover:text-zinc-300 transition pl-4 -indent-2 max-w-3xl"
                >
                  Frontal theta phase modulates asymmetric posterior neural mechanisms of spatial attention
                </a>

                <p className="text-xs uppercase tracking-[0.14em] text-zinc-600 mt-2 pl-6 -indent-2 ">
                  EEG • Visuospatial attention • Pseudoneglect • Phase-amplitude coupling
                </p>

              </div>



              <div>

                <a
                  href="https://pubmed.ncbi.nlm.nih.gov/42104235/"
                  target="_blank"
                  className="block text-[15px] leading-5 font-medium text-white hover:text-zinc-300 transition pl-4 -indent-2 max-w-3xl"
                >
                  Neural oscillatory dynamics reveal altered top-down and integrative mechanisms during face processing in autistic children and unaffected siblings of autistic children
                </a>

                <p className="text-xs uppercase tracking-[0.14em] text-zinc-600 mt-2 pl-6 -indent-2 ">
                  Oscillatory dynamics • EEG • Autism Spectrum Disorder • Face processing
                </p>

              </div>



              <div>

                <a
                  href="https://pubmed.ncbi.nlm.nih.gov/41993350/"
                  target="_blank"
                  className="block text-[15px] leading-5 font-medium text-white hover:text-zinc-300 transition pl-4 -indent-2 max-w-3xl"
                >
                  Instability of alpha oscillatory states in autism and familial liability:
                  Evidence from burst-resolved high-density electroencephalography (EEG)
                </a>

                <p className="text-xs uppercase tracking-[0.14em] text-zinc-600 mt-2 pl-6 -indent-2 ">
                  EEG • Alpha oscillations • Autism Spectrum Disorder
                </p>

              </div>

            </div>



            {/* TEAM LINK */}
            <a
              href="/team"
              className="group inline-flex items-center gap-4 text-zinc-400 hover:text-white transition"
            >

              <span className="uppercase tracking-[0.18em] text-s">
                Cognitive Neurophysiology Laboratory
              </span>

              <span className="text-xl group-hover:translate-x-1 transition">
                →
              </span>

            </a>

          </section>

          {/* STATISTICAL CONSULTING */}
          <section className="mb-8 border border-white/5 bg-[#111111] px-10 py-10">

            <div className="flex flex-col md:flex-row md:justify-between gap-6 mb-4">

              <div>

                <h3 className="text-3xl font-medium mb-2">
                  Statistical Consulting
                </h3>

                <p className="text-zinc-400 mb-2">
                  Department of Biostatistics, Albert Einstein College of Medicine • Bronx, NY
                </p>

                <p className="uppercase tracking-[0.18em] text-xs text-zinc-500">
                  Statistical Consultant
                </p>

              </div>

              <p className="text-sm text-zinc-500">
                2022 — Present
              </p>

            </div>

            <p className="ml-4 border-l border-white/10 pl-6 text-[15px] leading-[1.3] text-zinc-500 max-w-4xl mb-6 italic">
              Collaborating across interdisciplinary clinical research teams to provide
              statistical analysis, study design support, and computational methodology
              for projects spanning neurosurgery, dermatology, infectious disease,
              public health, and health disparities research.
            </p>



            {/* PUBLICATIONS */}
            <div className="space-y-6">

              <div>

                <a
                  href="https://pubmed.ncbi.nlm.nih.gov/38565574/"
                  target="_blank"
                  className="block text-[15px] leading-5 font-medium text-white hover:text-zinc-300 transition pl-4 -indent-2 max-w-3xl"
                >
                  Patients with unmet social needs are at higher risks of developing severe
                  long COVID-19 symptoms and neuropsychiatric sequela
                </a>

                <p className="text-xs uppercase tracking-[0.14em] text-zinc-600 mt-2 pl-6 -indent-2">
                  COVID-19 • Neuropsychiatry • Health disparities
                </p>

              </div>

              <div>

                <a
                  href="https://pubmed.ncbi.nlm.nih.gov/36611411/"
                  target="_blank"
                  className="block text-[15px] leading-5 font-medium text-white hover:text-zinc-300 transition pl-4 -indent-2 max-w-3xl"
                >
                  COVID-19 patients in the COVID-19 recovery and engagement (CORE)
                  clinics in the Bronx
                </a>

                <p className="text-xs uppercase tracking-[0.14em] text-zinc-600 mt-2 pl-6 -indent-2">
                  COVID-19 • Health disparities
                </p>

              </div>


              <div>

                <a
                  href="https://pubmed.ncbi.nlm.nih.gov/38754627/"
                  target="_blank"
                  className="block text-[15px] leading-5 font-medium text-white hover:text-zinc-300 transition pl-4 -indent-2 max-w-3xl"
                >
                  Surgical site infections are uncommon following nail biopsies in a
                  single-center case-control study of 502 patients
                </a>

                <p className="text-xs uppercase tracking-[0.14em] text-zinc-600 mt-2 pl-6 -indent-2">
                  Surgical outcomes • Dermatology
                </p>

              </div>



              <div>

                <a
                  href="https://pubmed.ncbi.nlm.nih.gov/40721032/"
                  target="_blank"
                  className="block text-[15px] leading-5 font-medium text-white hover:text-zinc-300 transition pl-4 -indent-2 max-w-3xl"
                >
                  Laser hair removal in patients with polycystic ovarian syndrome and darker skin:
                  A retrospective study
                </a>

                <p className="text-xs uppercase tracking-[0.14em] text-zinc-600 mt-2 pl-6 -indent-2">
                  Dermatology • PCOS
                </p>

              </div>


              <div>

                <a
                  href="https://pubmed.ncbi.nlm.nih.gov/41642133/"
                  target="_blank"
                  className="block text-[15px] leading-5 font-medium text-white hover:text-zinc-300 transition pl-4 -indent-2 max-w-3xl"
                >
                  Racial disparities in United States clinical trial enrollment for
                  Mycosis Fungoides and Sézary Syndrome
                </a>

                <p className="text-xs uppercase tracking-[0.14em] text-zinc-600 mt-2 pl-6 -indent-2">
                  Dermatology • Health disparities
                </p>

              </div>

            </div>

          </section>

          {/* NIH */}
          <section className="mb-8 border border-white/5 bg-[#111111] px-10 py-10">

            <div className="flex flex-col md:flex-row md:justify-between gap-6 mb-4">

              <div>

                <h3 className="text-3xl font-medium mb-2">
                  National Institutes of Health
                </h3>

                <p className="text-zinc-400 mb-2">
                  Juvenile Dermatomyositis Laboratory • Bethesda, MD
                </p>

                <p className="uppercase tracking-[0.18em] text-xs text-zinc-500">
                  Postbaccalaureate Researcher
                </p>

              </div>

              <p className="text-sm text-zinc-500">
                August 2020 — June 2022
              </p>

            </div>

            <p className="ml-4 border-l border-white/10 pl-6 text-[15px] leading-[1.3] text-zinc-500 max-w-4xl italic">
              Investigated the molecular and immunological mechanisms underlying
              juvenile dermatomyositis through large-scale transcriptomic analyses,
              integrating bulk and single-cell RNA sequencing approaches to characterize
              immune dysregulation and disease-associated cellular signaling pathways.
            </p>

          </section>



          {/* JAX */}
          <section className="border border-white/5 bg-[#111111] px-10 py-10">

            <div className="flex flex-col md:flex-row md:justify-between gap-6 mb-4">

              <div>

                <h3 className="text-3xl font-medium mb-2">
                  The Jackson Laboratory
                </h3>

                <p className="text-zinc-400 mb-2">
                  Forward Genetics, Behavior, Addiction Laboratory • Bar Harbor, ME
                </p>

                <p className="uppercase tracking-[0.18em] text-xs text-zinc-500">
                  Summer Research Fellow
                </p>

              </div>

              <p className="text-sm text-zinc-500">
                June 2019 — August 2019
              </p>

            </div>

            <p className="ml-4 border-l border-white/10 pl-6 text-[15px] leading-[1.3] text-zinc-500 max-w-4xl mb-6 italic">
              Conducted computational neurogenetics research focused on behavioral phenotyping
              in neurodevelopmental mouse models. Developed and optimized deep learning–based
              computer vision pipelines for automated pose estimation and quantitative gait analysis,
              enabling high-throughput assessment of locomotor and behavioral dynamics across
              genetically diverse mouse populations.
            </p>

            <div>

              <a
                href="https://pubmed.ncbi.nlm.nih.gov/35021077/"
                target="_blank"
                className="block text-[15px] leading-5 font-medium text-white hover:text-zinc-300 transition pl-4 -indent-2 max-w-3xl"
              >
                Stride-level analysis of mouse open field behavior using deep-learning-based pose estimation
              </a>

              <p className="text-xs uppercase tracking-[0.14em] text-zinc-600 mt-2 pl-6 -indent-2 ">
                Computational neuroscience • Machine learning • Behavioral phenotyping
              </p>

            </div>

          </section>

        </div>

      </section>



      {/* CLINICAL */}
      <section
        id="clinical"
        className="max-w-7xl mx-auto px-8 pb-16"
      >

        <div className="border-t border-white/5 pt-8">

          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-10">
            Clinical Experience
          </h2>

          <div className="grid md:grid-cols-2 gap-8">

            <div>

              <h3 className="text-2xl font-medium mb-3">
                MSTP Continuity Clinic
              </h3>

              <p className="text-sm text-zinc-300 mb-1">
                BRONX, NEW YORK
              </p>

              <p className="text-sm text-zinc-500 mb-6">
                April 2025 — May 2026
              </p>

              <p className="text-[17px] leading-5 text-zinc-300">
                Coordinated patient care at a weekly student-run outpatient clinic,
                strengthening clinical skills in history-taking, physical examination,
                diagnostic evaluation, and patient management.
              </p>

            </div>



            <div>

              <h3 className="text-2xl font-medium mb-3">
                ECHO Clinic
              </h3>

              <p className="text-sm text-zinc-300 mb-1">
                BRONX, NEW YORK
              </p>

              <p className="text-sm text-zinc-500 mb-6">
                September 2022 — October 2023
              </p>
              <p className="text-[17px] leading-5 text-zinc-300">
                Served as a patient advocate and community outreach coordinator,
                facilitating patient-provider communication and educational programming.
              </p>

            </div>

          </div>

        </div>

      </section>
      
      {/* TEACHING */}
      <section
        id="teaching"
        className="bg-[#050505] py-16 overflow-hidden"
      >

        {/* HEADER */}
        <div className="relative mb-10 overflow-hidden border-y border-white/5 bg-[#050505]">

          {/* TOP BAR */}
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />



          {/* GIANT SIDE TEXT */}
          <div className="absolute -left-12 top-1/2 -translate-y-1/2 rotate-[-90deg] hidden md:block">

            <p className="uppercase tracking-[0.7em] text-[11px] text-zinc-700 whitespace-nowrap">
              EDUCATION • TEACHING • OUTREACH • MENTORSHIP
            </p>

          </div>



          {/* FLOATING WORDS */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">

            <p className="absolute top-10 left-[12%] text-[11px] tracking-[0.35em] uppercase text-zinc-800">
              Neuroscience
            </p>

            <p className="absolute top-20 right-[16%] text-[11px] tracking-[0.35em] uppercase text-zinc-800">
              STEM
            </p>

            <p className="absolute bottom-16 left-[20%] text-[11px] tracking-[0.35em] uppercase text-zinc-800">
              Anatomy
            </p>

            <p className="absolute bottom-10 right-[12%] text-[11px] tracking-[0.35em] uppercase text-zinc-800">
              Mentorship
            </p>

          </div>



          {/* MAIN CONTENT */}
          <div className="relative z-10 max-w-6xl mx-auto px-6 py-8">

            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">

              {/* LEFT */}
              <div>

                <p className="uppercase tracking-[0.45em] text-[10px] text-zinc-500 mb-7">
                  Building Future Scientists & Physicians
                </p>

                <h2 className="text-3xl sm:text-5xl md:text-[60px] leading-[0.9] tracking-[-0.06em] font-semibold text-white">

                  TEACHING &
                  <br />

                  <span className="italic font-normal text-zinc-500">
                    mentorship
                  </span>

                </h2>

              </div>



              {/* RIGHT */}
              <div className="max-w-sm">

                <div className="border-l border-white/10 pl-5">

                  <p className="text-sm leading-relaxed text-zinc-400">
                    Teaching experiences spanning medical education, undergraduate laboratory instruction, high school STEM mentorship, and early childhood learning environments.
                  </p>

                </div>

              </div>

            </div>

          </div>



          {/* BOTTOM LINE */}
          <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

        </div>



        {/* EDUCATION FLOW */}
        <div className="max-w-6xl mx-auto px-6 space-y-10">



          {/* MEDICAL STUDENTS */}
          <div className="grid md:grid-cols-12 gap-1 items-start">

            <div className="md:col-span-3">

              <p className="uppercase tracking-[0.38em] text-[10px] text-zinc-600 mb-1">
                Medical Students
              </p>

              <div className="w-12 h-px bg-white/10" />

            </div>



            <div className="md:col-span-9 space-y-3">




              <div className="border border-white/10 bg-white/[0.02] px-5 py-4 hover:bg-white/[0.04] transition">

                <div className="flex items-center justify-between gap-6 mb-1 flex-wrap">

                  <h3 className="uppercase tracking-[0.2em] text-[12px] text-white">
                    Albert Einstein Anatomy & Physiology
                  </h3>

                  <p className="text-[10px] uppercase tracking-[0.18em] text-zinc-500 whitespace-nowrap">
                    November 2022 — Present
                  </p>

                </div>

                <p className="text-[11px] uppercase tracking-[0.18em] text-zinc-400 mb-0">
                  Teaching & Laboratory Assistant< br/>
                  Chief Peer Assistant
                </p>

              </div>

            </div>

          </div>



          {/* UNDERGRAD */}
          <div className="grid md:grid-cols-12 gap-6 items-start">

            <div className="md:col-span-3">

              <p className="uppercase tracking-[0.38em] text-[10px] text-zinc-600 mb-3">
                Undergraduate Students
              </p>

              <div className="w-12 h-px bg-white/10" />

            </div>



            <div className="md:col-span-9">

              <div className="border border-white/10 bg-white/[0.02] px-5 py-4 hover:bg-white/[0.04] transition">

                <div className="flex items-center justify-between gap-6 mb-1 flex-wrap">

                  <h3 className="uppercase tracking-[0.2em] text-[12px] text-white">
                    Wheaton College Chemistry Department
                  </h3>

                  <p className="text-[10px] uppercase tracking-[0.18em] text-zinc-500 whitespace-nowrap">
                    August 2018 — January 2020
                  </p>

                </div>

                <p className="text-[11px] uppercase tracking-[0.18em] text-zinc-400 mb-0">
                  General & Organic Chemistry Laboratory Assistant
                </p>


              </div>

            </div>

          </div>



          {/* HIGH SCHOOL */}
          <div className="grid md:grid-cols-12 gap-6 items-start">

            <div className="md:col-span-3">

              <p className="uppercase tracking-[0.38em] text-[10px] text-zinc-600 mb-3">
                High School Students
              </p>

              <div className="w-12 h-px bg-white/10" />

            </div>



            <div className="md:col-span-9 space-y-3">

              <div className="border border-white/10 bg-white/[0.02] px-5 py-4 hover:bg-white/[0.04] transition">

                <div className="flex items-center justify-between gap-6 mb-1 flex-wrap">

                  <h3 className="uppercase tracking-[0.2em] text-[12px] text-white">
                    Polygence
                  </h3>

                  <p className="text-[10px] uppercase tracking-[0.18em] text-zinc-500 whitespace-nowrap">
                    September 2023 — Present
                  </p>

                </div>

                <p className="text-[11px] uppercase tracking-[0.18em] text-zinc-400 mb-0">
                  High School Research Mentor
                </p>

              </div>



              <div className="border border-white/10 bg-white/[0.02] px-5 py-4 hover:bg-white/[0.04] transition">

                <div className="flex items-center justify-between gap-6 mb-1 flex-wrap">

                  <h3 className="uppercase tracking-[0.2em] text-[12px] text-white">
                    Prince George Biomedical Mentorship Program
                  </h3>

                  <p className="text-[10px] uppercase tracking-[0.18em] text-zinc-500 whitespace-nowrap">
                    October 2020 — May 2022
                  </p>

                </div>

                <p className="text-[11px] uppercase tracking-[0.18em] text-zinc-400 mb-0">
                  Biomedical Mentor
                </p>


              </div>

            </div>

          </div>



          {/* ELEMENTARY SCHOOL */}
          <div className="grid md:grid-cols-12 gap-6 items-start">

            <div className="md:col-span-3">

              <p className="uppercase tracking-[0.38em] text-[10px] text-zinc-600 mb-3">
                Elementary & Middle School
              </p>

              <div className="w-12 h-px bg-white/10" />

            </div>



            <div className="md:col-span-9 space-y-3">

              <div className="border border-white/10 bg-white/[0.02] px-5 py-4 hover:bg-white/[0.04] transition">

                <div className="flex items-center justify-between gap-6 mb-1 flex-wrap">

                  <h3 className="uppercase tracking-[0.2em] text-[12px] text-white">
                    YMCA Reach and Rise Program
                  </h3>

                  <p className="text-[10px] uppercase tracking-[0.18em] text-zinc-500 whitespace-nowrap">
                    November 2019 — April 2020
                  </p>

                </div>

                <p className="text-[11px] uppercase tracking-[0.18em] text-zinc-400 mb-0">
                  Youth Therapeutic Mentor
                </p>


              </div>



              <div className="border border-white/10 bg-white/[0.02] px-5 py-4 hover:bg-white/[0.04] transition">

                <div className="flex items-center justify-between gap-6 mb-1 flex-wrap">

                  <h3 className="uppercase tracking-[0.2em] text-[12px] text-white">
                    Wheaton Tutor Outreach Program
                  </h3>

                  <p className="text-[10px] uppercase tracking-[0.18em] text-zinc-500 whitespace-nowrap">
                    August 2017 — January 2018
                  </p>

                </div>

                <p className="text-[11px] uppercase tracking-[0.18em] text-zinc-400 mb-0">
                  Yelle Elementary School Tutor
                </p>


              </div>

            </div>

          </div>



          {/* PRESCHOOL */}
          <div className="grid md:grid-cols-12 gap-6 items-start">

            <div className="md:col-span-3">

              <p className="uppercase tracking-[0.38em] text-[10px] text-zinc-600 mb-3">
                Preschool
              </p>

              <div className="w-12 h-px bg-white/10" />

            </div>



            <div className="md:col-span-9">

              <div className="border border-white/10 bg-white/[0.02] px-5 py-4 hover:bg-white/[0.04] transition">

                <div className="flex items-center justify-between gap-6 mb-1 flex-wrap">

                  <h3 className="uppercase tracking-[0.2em] text-[12px] text-white">
                    Elizabeth Amen Nursery School
                  </h3>

                  <p className="text-[10px] uppercase tracking-[0.18em] text-zinc-500 whitespace-nowrap">
                    January 2018 — March 2020
                  </p>

                </div>

                <p className="text-[11px] uppercase tracking-[0.18em] text-zinc-400 mb-0">
                  Teaching Assistant
                </p>


              </div>

            </div>

          </div>

        </div>

      </section>
      {/* LEADERSHIP */}
      <section
        id="leadership"
        className="bg-[#050505] py-10 overflow-hidden"
      >

        {/* HEADER */}
        <div className="relative mb-8 overflow-hidden border-y border-white/5 bg-[#0a0a0a] py-10">

          {/* BACKGROUND TEXT */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">

            <h1 className="text-[120px] md:text-[220px] font-semibold tracking-[-0.08em] text-white/[0.025] leading-none whitespace-nowrap">
              LEADERSHIP
            </h1>

          </div>



          {/* GRID */}
          <div className="absolute inset-0 opacity-[0.04]">

            <div className="h-full w-full bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:64px_64px]" />

          </div>



          {/* CONTENT */}
          <div className="relative z-10 text-center">

            <p className="uppercase tracking-[0.42em] text-[11px] text-zinc-500 mb-6">
              Leadership • Mentorship • Outreach
            </p>

            <h2 className="text-5xl md:text-5xl font-semibold tracking-tight text-white leading-none mb-5">
              Leadership &
              <br />
              Outreach
            </h2>

            <div className="flex items-center justify-center gap-3">

              <div className="w-10 h-px bg-white/15" />

              <p className="text-[11px] uppercase tracking-[0.28em] text-zinc-500">
                Medicine • Technology • Athletics • Research
              </p>

              <div className="w-10 h-px bg-white/15" />

            </div>

          </div>

        </div>



        {/* BOX CLOUD */}
        <div className="max-w-6xl mx-auto px-4">

          {/* ROW 1 */}
          <div className="flex justify-center gap-3 mb-3 flex-wrap">

            <div className="border border-white/10 px-7 py-4">
              <p className="uppercase tracking-[0.24em] text-[11px] text-zinc-300 whitespace-nowrap">
                MSTP Social Media Director
              </p>
            </div>

            <div className="border border-white/10 px-7 py-4">
              <p className="uppercase tracking-[0.24em] text-[11px] text-zinc-300 whitespace-nowrap">
                MSTP Recruitment Chair
              </p>
            </div>

            <div className="border border-white/10 px-7 py-4">
              <p className="uppercase tracking-[0.24em] text-[11px] text-zinc-300 whitespace-nowrap">
                AI in Medicine Executive Board
              </p>
            </div>

            <div className="border border-white/10 px-7 py-4">
              <p className="uppercase tracking-[0.24em] text-[11px] text-zinc-300 whitespace-nowrap">
                Association of Women Surgeons Executive Board
              </p>
            </div>

          </div>



          {/* ROW 2 */}
          <div className="flex justify-center gap-3 mb-3 flex-wrap">

            <div className="border border-white/10 px-7 py-4">
              <p className="uppercase tracking-[0.24em] text-[11px] text-zinc-300 whitespace-nowrap">
                Pediatrics Interest Group
              </p>
            </div>


            <div className="border border-white/10 px-7 py-4">
              <p className="uppercase tracking-[0.24em] text-[11px] text-zinc-300 whitespace-nowrap">
                Orthopedic Surgery Interest Group
              </p>
            </div>

          </div>



          {/* ROW 3 */}
          <div className="flex justify-center gap-3 mb-3 flex-wrap">

            <div className="border border-white/10 px-7 py-4">
              <p className="uppercase tracking-[0.24em] text-[11px] text-zinc-300 whitespace-nowrap">
                NCAA DIII Student-Athlete Advisory Committee
              </p>
            </div>

            <div className="border border-white/10 px-7 py-4">
              <p className="uppercase tracking-[0.24em] text-[11px] text-zinc-300 whitespace-nowrap">
                Wheaton Athletic Mentor Board
              </p>
            </div>

          </div>


        </div>

      </section>
      {/* AWARDS & FUNDING */}
      <section
        id="awards"
        className="max-w-7xl mx-auto px-8 pb-32"
      >

        <div className="border-t border-white/5 pt-16">

          <div className="flex items-end justify-between mb-16">

            <div>

              <p className="uppercase tracking-[0.28em] text-xs text-zinc-600 mb-4">
                Awards • Fellowships • Honors • Grants
              </p>

              <h2 className="text-4xl md:text-5xl font-semibold tracking-tight">
                Awards & Funding
              </h2>

            </div>

          </div>



          {/* HORIZONTAL TIMELINE */}
          <div className="relative">

            {/* CENTER LINE */}
            <div className="absolute top-4 left-0 w-full h-px bg-white/10" />



            <div className="grid md:grid-cols-4 gap-10 relative">

              {/* COLUMN */}
              <div>

                <div className="w-2 h-2 rounded-full bg-white mb-8 relative z-10" />

                <p className="text-xs tracking-[0.22em] uppercase text-zinc-600 mb-6">
                  2017
                </p>

                <div className="space-y-5">

                  <div>
                    <p className="text-white leading-5">
                      Trustee Merit Scholarship
                    </p>
                  </div>

                  <div>
                    <p className="text-white leading-5">
                      Wheaton College May Fellows Honor Program
                    </p>
                  </div>

                  <div>
                    <p className="text-white leading-5">
                      Dean’s List
                    </p>
                  </div>

                </div>

              </div>



              {/* COLUMN */}
              <div>

                <div className="w-2 h-2 rounded-full bg-white mb-8 relative z-10" />

                <p className="text-xs tracking-[0.22em] uppercase text-zinc-600 mb-6">
                  2018
                </p>

                <div className="space-y-5">

 
                  <div>
                    <p className="text-white leading-5">
                      Award for Excellence in Hispanic Studies
                    </p>
                  </div>

                 <div>
                    <p className="text-white leading-5">
                      Charles A. Dana Scholarship
                    </p>
                  </div>

                  <div>
                    <p className="text-white leading-5">
                      Candace Whiffen Dyal ’76 Scholarship
                    </p>
                  </div>

                  <div>
                    <p className="text-white leading-5">
                      NEWMAC Academic All-Conference
                    </p>
                  </div>

                  <div>
                    <p className="text-white leading-5">
                      Dean’s List
                    </p>
                  </div>

                </div>

              </div>



              {/* COLUMN */}
              <div>

                <div className="w-2 h-2 rounded-full bg-white mb-8 relative z-10" />

                <p className="text-xs tracking-[0.22em] uppercase text-zinc-600 mb-6">
                  2019 - 2020
                </p>

                <div className="space-y-5">

                  <div>
                    <p className="text-white leading-5">
                      Magna Cum Laude
                    </p>
                  </div>
                  
                  <div>
                    <p className="text-white leading-5">
                      Porter Fellowship Fund
                    </p>
                  </div>


                  <div>
                    <p className="text-white leading-5">
                      Richard & Virginia Thornburgh Leadership Award
                    </p>
                  </div>

                  <div>
                    <p className="text-white leading-5">
                      NEWMAC Academic All-Conference
                    </p>
                  </div>

                  <div>
                    <p className="text-white leading-5">
                      Dean’s List
                    </p>
                  </div>

                </div>

              </div>




              
              {/* COLUMN */}
              <div>

                <div className="w-2 h-2 rounded-full bg-white mb-8 relative z-10" />

                <p className="text-xs tracking-[0.22em] uppercase text-zinc-600 mb-6">
                  2024
                </p>

                <div className="space-y-5">

                  <div>
                    <p className="text-white leading-5">
                      Award of Excellence in Medical Education
                    </p>
                  </div>

                </div>


              </div>

            </div>

          </div>

        </div>

      </section>


      {/* FOOTER */}
      <footer className="border-t border-white/5">

        <div className="max-w-7xl mx-auto px-8 py-10 flex flex-col md:flex-row justify-between gap-4 text-sm text-zinc-500">

          <p>
            Megan Darrell
          </p>

          <p>
            Albert Einstein College of Medicine
          </p>

        </div>

      </footer>

    </main>
  )
}