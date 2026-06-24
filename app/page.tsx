import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';

export default function Home() {
  return (
    <>
      <Header />
      <main className="pt-20">
        

<section className="relative min-h-screen flex flex-col items-center justify-center pt-20 px-margin-mobile overflow-hidden" id="home">


<div className="relative z-10 text-center max-w-4xl transition-all duration-700 opacity-100 translate-y-0">
<div className="mb-6 inline-flex items-center px-4 py-1.5 glass-card rounded-full border border-primary/20">
<span className="w-2 h-2 rounded-full bg-primary-container animate-pulse mr-2"></span>
<span className="font-code text-label-sm uppercase tracking-widest text-primary">Available for Collaboration</span>
</div>
<h1 className="font-headline-xl text-headline-xl mb-6 text-primary tracking-tight">Engineering the Future of Intelligent Systems</h1>
<p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto mb-10">
                    Building intelligent systems and high-performance web experiences with mathematical precision and a nature-inspired logic.
                </p>
<div className="flex flex-col sm:flex-row gap-4 justify-center">
<a className="neon-button bg-primary-container text-on-primary-container px-8 py-4 rounded-full font-bold text-center" href="#projects">View Projects</a>
<a className="glass-card text-on-surface px-8 py-4 rounded-full font-bold text-center border border-white/10" href="#contact">Let's Connect</a>
</div>
</div>

<div className="mt-20 w-full max-w-2xl glass-card rounded-xl p-6 relative group overflow-hidden transition-all duration-700 opacity-100 translate-y-0">
<div className="flex gap-2 mb-4">
<div className="w-3 h-3 rounded-full bg-red-500/50"></div>
<div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
<div className="w-3 h-3 rounded-full bg-green-500/50"></div>
</div>
<div className="font-code text-body-md text-on-surface-variant">
<p className="flex items-center gap-2"><span className="text-primary-container">$</span> <span className="">whoami</span></p>
<p className="mt-1 text-on-surface">Shayak Maity</p>
<p className="mt-4 flex items-center gap-2"><span className="text-primary-container">$</span> <span className="">cat expertise.json</span></p>
<pre className="mt-1 text-primary/80 overflow-x-auto no-scrollbar">{"{"}
  "focus": ["AI/ML Systems", "Core Web Architecture"],
  "philosophy": "High-Tech Minimalism",
  "status": "Engineering the Future"
{"}"}</pre>
</div>
</div>
</section>

<section className="py-section-gap px-margin-mobile max-w-[1200px] mx-auto" id="skills">
<div className="text-center mb-20 transition-all duration-700 opacity-100 translate-y-0">
<h2 className="font-headline-lg text-headline-lg mb-4">Technical Arsenal</h2>
<div className="w-20 h-1 bg-primary-container mx-auto"></div>
</div>
<div className="grid grid-cols-1 md:grid-cols-3 gap-gutter transition-all duration-700 opacity-100 translate-y-0">

<div className="glass-card p-8 rounded-xl flex flex-col gap-4">
<div className="w-12 h-12 rounded-lg bg-primary-container/10 flex items-center justify-center text-primary-container">
<span className="material-symbols-outlined text-3xl" style={{fontVariationSettings: "'FILL' 1"}}>neurology</span>
</div>
<h3 className="font-headline-md text-headline-md text-primary">AI/ML &amp; Neural Networks</h3>
<p className="text-on-surface-variant">Architecting deep learning models and predictive analytics systems to solve complex data challenges.</p>
<div className="flex flex-wrap gap-2 mt-auto pt-4">
<span className="font-code text-label-sm px-2 py-1 bg-surface-container rounded-md border border-white/5">PyTorch</span>
<span className="font-code text-label-sm px-2 py-1 bg-surface-container rounded-md border border-white/5">TensorFlow</span>
</div>
</div>

<div className="glass-card p-8 rounded-xl flex flex-col gap-4">
<div className="w-12 h-12 rounded-lg bg-primary-container/10 flex items-center justify-center text-primary-container">
<span className="material-symbols-outlined text-3xl" style={{fontVariationSettings: "'FILL' 1"}}>terminal</span>
</div>
<h3 className="font-headline-md text-headline-md text-primary">Python Automation</h3>
<p className="text-on-surface-variant">Scripting elegant solutions for workflow optimization and complex system orchestration.</p>
<div className="flex flex-wrap gap-2 mt-auto pt-4">
<span className="font-code text-label-sm px-2 py-1 bg-surface-container rounded-md border border-white/5">FastAPI</span>
<span className="font-code text-label-sm px-2 py-1 bg-surface-container rounded-md border border-white/5">Selenium</span>
</div>
</div>

<div className="glass-card p-8 rounded-xl flex flex-col gap-4">
<div className="w-12 h-12 rounded-lg bg-primary-container/10 flex items-center justify-center text-primary-container">
<span className="material-symbols-outlined text-3xl" style={{fontVariationSettings: "'FILL' 1"}}>new_window</span>
</div>
<h3 className="font-headline-md text-headline-md text-primary">Web Development</h3>
<p className="text-on-surface-variant">Crafting high-performance, responsive web experiences with extreme attention to digital craft.</p>
<div className="flex flex-wrap gap-2 mt-auto pt-4">
<span className="font-code text-label-sm px-2 py-1 bg-surface-container rounded-md border border-white/5">Next.js</span>
<span className="font-code text-label-sm px-2 py-1 bg-surface-container rounded-md border border-white/5">TypeScript</span>
</div>
</div>
</div>
</section>

<section className="py-section-gap px-margin-mobile bg-surface-container/30" id="projects">
<div className="max-w-[1200px] mx-auto transition-all duration-700 opacity-100 translate-y-0">
<div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
<div>
<h2 className="font-headline-lg text-headline-lg mb-4">Selected Works</h2>
<p className="text-on-surface-variant font-body-lg">A portfolio of projects bridging technical logic and visual clarity.</p>
</div>
<a className="text-primary hover:underline underline-offset-8 transition-all flex items-center gap-2 group" href="#">
                        Browse GitHub <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
</a>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 gap-12">

<div className="group relative">
<div className="aspect-video w-full glass-card rounded-xl overflow-hidden mb-6">
<div className="w-full h-full bg-center bg-cover transition-transform duration-500 group-hover:scale-105" data-alt="A professional visualization of a high-tech software dashboard showing complex data charts and neural network node connections. The UI is clean, minimalist, and uses a dark color palette with electric cyan accents, echoing the high-performance Silicon Meadow design language. The lighting is soft and cinematic, highlighting the glass textures." style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCDp7fwpQR7sUhcBL56LV_czIMWU9RGJFC8jYPuf-nQkVGKXmZmyDVjo4rkDAFZvzKtaIxzUttStlmkWZ7ccBu5P0tItM3AnLtv20F38LESB6CTesW0gMHq6fOXN10OFYvmY40W-wWBN7nPNMeLbiIY1MlFjXAWJ5uYLBQWNQQux1fskTN2I4EPKDJUeku6wcRlRpwJGCcIyuBXT9zc63qVU4-g_HgcnWweJGFaxL3py_jNduPBqKduhHE5RsBCRNsgzPN8mm9A-QI")'}}>
</div>
</div>
<div className="flex justify-between items-start">
<div>
<h3 className="font-headline-md text-headline-md mb-2">NeuralSynth Orchestrator</h3>
<p className="text-on-surface-variant mb-4">An end-to-end platform for managing large-scale distributed neural network training with real-time feedback loops.</p>
<div className="flex gap-3">
<span className="font-code text-label-sm uppercase tracking-wider text-primary opacity-60">AI Engineering</span>
<span className="font-code text-label-sm uppercase tracking-wider text-primary opacity-60">React</span>
</div>
</div>
<a className="w-10 h-10 rounded-full glass-card flex items-center justify-center hover:bg-primary-container hover:text-on-primary-container" href="#">
<span className="material-symbols-outlined">launch</span>
</a>
</div>
</div>

<div className="group relative">
<div className="aspect-video w-full glass-card rounded-xl overflow-hidden mb-6">
<div className="w-full h-full bg-center bg-cover transition-transform duration-500 group-hover:scale-105" data-alt="A minimalist architectural visualization of a digital logic circuit rendered in a sleek, 3D glass style. The components are glowing with subtle white and cyan light, set against a deep obsidian background. The composition is asymmetrical and balanced, reflecting advanced engineering and high-end tech laboratory aesthetics." style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDNjOmPVP_nHLLbc2Seq9taXqhRseQ_vJlkZz516L80Y72D1aEa6s0g1RLhnXUMEGXF6-X7tc8hLI5W21npUMWCjK7v5I9y2KO2KaBdDbO8j5cWs4QhQlAhhJ14ylc5rMAu4bt0f8wGc-v4DpRX8bBcwfeeAStPbi1zgO8V1A9Y4m4uwLTwf8kbFMBhWWsDn2jxgwaqe4nZSVH49BDpaHytyjM74wyGbHADXl0altLH1HMg_bqs5a5lG6DRNE8_50Jfq0dsrmjyans")'}}>
</div>
</div>
<div className="flex justify-between items-start">
<div>
<h3 className="font-headline-md text-headline-md mb-2">LogicGate Simulator</h3>
<p className="text-on-surface-variant mb-4">A high-fidelity digital logic design and simulation environment for academic research and educational demonstration.</p>
<div className="flex gap-3">
<span className="font-code text-label-sm uppercase tracking-wider text-primary opacity-60">Digital Logic</span>
<span className="font-code text-label-sm uppercase tracking-wider text-primary opacity-60">WebAssembly</span>
</div>
</div>
<a className="w-10 h-10 rounded-full glass-card flex items-center justify-center hover:bg-primary-container hover:text-on-primary-container" href="#">
<span className="material-symbols-outlined">launch</span>
</a>
</div>
</div>
</div>
</div>
</section>

<section className="py-section-gap px-margin-mobile relative overflow-hidden" id="contact">
<div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-container/5 blur-[120px] -z-10 rounded-full transition-all duration-700 opacity-100 translate-y-0"></div>
<div className="max-w-[800px] mx-auto glass-card p-10 md:p-16 rounded-2xl transition-all duration-700 opacity-100 translate-y-0">
<div className="text-center mb-12">
<h2 className="font-headline-lg text-headline-lg mb-4">Start a Project</h2>
<p className="text-on-surface-variant font-body-lg">Have a vision for a high-performance system? Let's engineer it together.</p>
</div>
<form className="grid grid-cols-1 md:grid-cols-2 gap-8">
<div className="flex flex-col gap-2">
<label className="font-code text-label-sm text-primary uppercase tracking-widest">Name</label>
<input className="bg-surface-container border-0 border-b border-outline-variant focus:border-primary-container focus:ring-0 transition-colors py-3 px-0 text-on-surface placeholder-on-surface-variant/30" placeholder="Alan Turing" type="text" />
</div>
<div className="flex flex-col gap-2">
<label className="font-code text-label-sm text-primary uppercase tracking-widest">Email</label>
<input className="bg-surface-container border-0 border-b border-outline-variant focus:border-primary-container focus:ring-0 transition-colors py-3 px-0 text-on-surface placeholder-on-surface-variant/30" placeholder="alan@enigma.io" type="email" />
</div>
<div className="md:col-span-2 flex flex-col gap-2">
<label className="font-code text-label-sm text-primary uppercase tracking-widest">Message</label>
<textarea className="w-full bg-surface-container border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary-container transition-colors min-h-[120px] resize-y" placeholder="Describe the system you're building..." rows={4}></textarea>
</div>
<div className="md:col-span-2 pt-6">
<button className="w-full neon-button bg-primary-container text-on-primary-container py-4 rounded-full font-bold flex items-center justify-center gap-2 active:scale-[0.98]" type="submit">
                            Transmit Signal <span className="material-symbols-outlined">send</span>
</button>
</div>
</form>
</div>
</section>

      </main>
      <Footer />
    </>
  );
}