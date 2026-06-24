import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';

export default function About() {
  return (
    <>
      <Header />
      <main className="pt-20">

        <div className="max-w-[1200px] mx-auto px-margin-mobile">

          <section className="grid grid-cols-1 md:grid-cols-12 gap-gutter mb-section-gap">
            <div className="md:col-span-7 flex flex-col justify-center">
              <span className="font-code text-label-sm text-primary-container mb-4 tracking-widest">ABOUT THE ARCHITECT</span>
              <h1 className="font-headline-xl text-headline-xl md:text-headline-xl mb-8 leading-[1.1]">Engineering <br /><span className="text-outline">Intelligence.</span></h1>
              <div className="space-y-6 max-w-xl">
                <p className="text-body-lg font-body-lg text-on-surface-variant">
                  Hi, I am Shayak Maity, a Software Engineer dedicated to bridging the gap between raw data and intelligent execution. My work centers on building systems that don't just process information, but understand it.
                </p>
                <p className="text-body-md font-body-md text-on-surface-variant/80">
                  With a focus on high-performance architecture and modern AI integration, I craft digital ecosystems that are as resilient as they are efficient. I believe in code that is clean, logic that is nature-inspired, and user experiences that feel invisible.
                </p>
              </div>
            </div>
            <div className="md:col-span-5 relative mt-12 md:mt-0">
              <div className="glass-card rounded-xl p-2 rotate-2 hover:rotate-0 transition-transform duration-500 overflow-hidden aspect-square">
                <div className="w-full h-full rounded-lg bg-surface-container overflow-hidden">
                  <img
                    className="w-full h-full object-cover grayscale contrast-125 opacity-80"
                    data-alt="Your image description"
                    src="/profile.png"
                  />

                </div>

                <div className="absolute -bottom-6 -right-6 w-32 h-32 border-r-2 border-b-2 border-primary/20 rounded-br-3xl pointer-events-none"></div>
              </div>
            </div>
          </section>

          <section className="mb-section-gap">
            <div className="flex items-end justify-between mb-12">
              <div>
                <span className="font-code text-label-sm text-primary-container mb-2 block">TECHNICAL STACK</span>
                <h2 className="font-headline-lg text-headline-lg">Skill Matrix</h2>
              </div>
              <div className="hidden md:block h-[1px] flex-grow mx-12 bg-white/10 mb-3"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

              <div className="glass-card p-8 rounded-xl md:row-span-2">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 rounded-lg bg-primary-container/10 flex items-center justify-center text-primary-container">
                    <span className="material-symbols-outlined text-3xl">developer_board</span>
                  </div>
                  <h3 className="font-headline-md text-headline-md">Core Engineering</h3>
                </div>
                <ul className="space-y-6">
                  <li className="group">
                    <div className="flex justify-between mb-2">
                      <span className="font-body-md font-medium">System Architecture</span>
                      <span className="font-code text-label-sm text-on-surface-variant">95%</span>
                    </div>
                    <div className="h-1 bg-surface-container rounded-full overflow-hidden">
                      <div className="h-full bg-primary-container w-[95%] group-hover:scale-x-105 transition-transform origin-left duration-500"></div>
                    </div>
                  </li>
                  <li className="group">
                    <div className="flex justify-between mb-2">
                      <span className="font-body-md font-medium">Distributed Systems</span>
                      <span className="font-code text-label-sm text-on-surface-variant">88%</span>
                    </div>
                    <div className="h-1 bg-surface-container rounded-full overflow-hidden">
                      <div className="h-full bg-primary-container w-[88%] group-hover:scale-x-105 transition-transform origin-left duration-500"></div>
                    </div>
                  </li>
                  <li className="group">
                    <div className="flex justify-between mb-2">
                      <span className="font-body-md font-medium">DevOps &amp; CI/CD</span>
                      <span className="font-code text-label-sm text-on-surface-variant">90%</span>
                    </div>
                    <div className="h-1 bg-surface-container rounded-full overflow-hidden">
                      <div className="h-full bg-primary-container w-[90%] group-hover:scale-x-105 transition-transform origin-left duration-500"></div>
                    </div>
                  </li>
                </ul>
                <div className="mt-12 pt-8 border-t border-white/5">
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 glass-card text-label-sm font-code text-primary rounded-full">Python</span>
                    <span className="px-3 py-1 glass-card text-label-sm font-code text-primary rounded-full">Go</span>
                    <span className="px-3 py-1 glass-card text-label-sm font-code text-primary rounded-full">Rust</span>
                    <span className="px-3 py-1 glass-card text-label-sm font-code text-primary rounded-full">Docker</span>
                    <span className="px-3 py-1 glass-card text-label-sm font-code text-primary rounded-full">Kubernetes</span>
                  </div>
                </div>
              </div>

              <div className="glass-card p-8 rounded-xl md:col-span-2">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-lg bg-primary-container/10 flex items-center justify-center text-primary-container">
                    <span className="material-symbols-outlined text-3xl">psychology</span>
                  </div>
                  <h3 className="font-headline-md text-headline-md">AI &amp; Automation</h3>
                </div>
                <div className="grid md:grid-cols-2 gap-8">
                  <p className="text-body-md text-on-surface-variant">
                    Designing autonomous agents and predictive models that streamline complex workflows. Specialized in NLP and LLM orchestration.
                  </p>
                  <div className="flex flex-wrap gap-3 content-start">
                    <div className="flex items-center gap-2 px-4 py-2 bg-surface-container rounded-lg border border-white/5">
                      <span className="material-symbols-outlined text-primary-container scale-75">auto_awesome</span>
                      <span className="font-body-md">MLOps</span>
                    </div>
                    <div className="flex items-center gap-2 px-4 py-2 bg-surface-container rounded-lg border border-white/5">
                      <span className="material-symbols-outlined text-primary-container scale-75">link</span>
                      <span className="font-body-md">LangChain</span>
                    </div>
                    <div className="flex items-center gap-2 px-4 py-2 bg-surface-container rounded-lg border border-white/5">
                      <span className="material-symbols-outlined text-primary-container scale-75">data_object</span>
                      <span className="font-body-md">PyTorch</span>
                    </div>
                    <div className="flex items-center gap-2 px-4 py-2 bg-surface-container rounded-lg border border-white/5">
                      <span className="material-symbols-outlined text-primary-container scale-75">hub</span>
                      <span className="font-body-md">Neural Nets</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="glass-card p-8 rounded-xl">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-lg bg-primary-container/10 flex items-center justify-center text-primary-container">
                    <span className="material-symbols-outlined text-3xl">language</span>
                  </div>
                  <h3 className="font-headline-md text-headline-md">Web Tech</h3>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 rounded-lg bg-white/5">
                    <span className="font-body-md">Next.js / React</span>
                    <span className="material-symbols-outlined text-primary text-sm">verified</span>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-lg bg-white/5">
                    <span className="font-body-md">TypeScript</span>
                    <span className="material-symbols-outlined text-primary text-sm">verified</span>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-lg bg-white/5">
                    <span className="font-body-md">Tailwind CSS</span>
                    <span className="material-symbols-outlined text-primary text-sm">verified</span>
                  </div>
                </div>
              </div>

              <div className="glass-card p-8 rounded-xl bg-primary-container/5 border-primary-container/20">
                <h3 className="font-headline-md text-headline-md mb-4 text-primary">Domain Expertise</h3>
                <div className="space-y-2">
                  <div className="flex items-start gap-3">
                    <span className="text-primary mt-1">/</span>
                    <p className="text-body-md font-medium">FinTech Systems</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-primary mt-1">/</span>
                    <p className="text-body-md font-medium">SaaS Infrastructure</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-primary mt-1">/</span>
                    <p className="text-body-md font-medium">Real-time Analytics</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="mb-section-gap">
            <div className="max-w-4xl mx-auto">
              <div className="bg-surface-container-highest rounded-t-xl px-4 py-3 flex items-center gap-2 border-x border-t border-white/10">
                <div className="terminal-dot bg-error"></div>
                <div className="terminal-dot bg-tertiary-container"></div>
                <div className="terminal-dot bg-primary-container"></div>
                <span className="font-code text-label-sm ml-4 opacity-40">shmaity --status</span>
              </div>
              <div className="glass-card rounded-b-xl p-8 border-t-0 font-code text-body-md leading-relaxed text-on-surface-variant">
                <p className="mb-4"><span className="text-primary-container">$</span> cat profile.json</p>
                <div className="pl-6 space-y-1">
                  <p><span className="text-primary">{"{"}</span></p>
                  <p className="pl-4">"role": <span className="text-secondary">"Software Engineer"</span>,</p>
                  <p className="pl-4">"focus": <span className="text-secondary">["AI Integration", "Cloud Architecture"]</span>,</p>
                  <p className="pl-4">"experience": <span className="text-secondary">"Fresher"</span>,</p>
                  <p className="pl-4">"philosophy": <span className="text-secondary">"Code is temporary, Logic is eternal"</span>,</p>
                  <p className="pl-4">"current_status": <span className="text-primary-container">"Seeking high-impact challenges"</span></p>
                  <p><span className="text-primary">{"}"}</span></p>
                </div>
                <p className="mt-8"><span className="text-primary-container">$</span> <span className="animate-pulse">_</span></p>
              </div>
            </div>
          </section>

          <section className="text-center">
            <h3 className="font-headline-lg text-headline-lg mb-8">Ready to evolve your stack?</h3>
            <div className="flex flex-col md:flex-row justify-center gap-4">
              <a className="px-8 py-4 bg-primary-container text-on-primary-container rounded-lg font-bold neon-glow transition-all active:scale-95" href="#">Initiate Discussion</a>
              <a className="px-8 py-4 border border-white/20 rounded-lg font-bold hover:bg-white/5 transition-colors" href="#">Download Portolio.pdf</a>
            </div>
          </section>
        </div>

      </main>
      <Footer />
    </>
  );
}