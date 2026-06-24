import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';

export default function Contact() {
  return (
    <>
      <Header />
      <main className="pt-20">
        

<div className="absolute top-0 right-0 -z-10 opacity-20">

</div>
<div className="max-w-[1200px] mx-auto px-margin-mobile">

<div className="mb-20">
<h1 className="font-headline-xl text-headline-xl-mobile md:text-headline-xl mb-4 text-primary">Let's build something <br /><span className="text-on-surface">extraordinary.</span></h1>
<p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
                    I'm currently open to new collaborations and engineering challenges. Whether you have a project in mind or just want to talk shop, my inbox is always open.
                </p>
</div>
<div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">

<div className="lg:col-span-7 glass-card p-8 md:p-12 rounded-xl">
<form className="flex flex-col gap-10" id="contactForm">
<div className="relative group">
<label className="font-label-sm text-label-sm text-on-surface-variant block mb-2 uppercase tracking-widest">Name</label>
<input className="w-full bg-transparent border-t-0 border-x-0 border-b border-white/20 px-0 py-3 text-body-lg focus:ring-0 input-gradient-focus transition-all placeholder:text-white/10" placeholder="John Doe" required type="text" />
</div>
<div className="relative group">
<label className="font-label-sm text-label-sm text-on-surface-variant block mb-2 uppercase tracking-widest">Email</label>
<input className="w-full bg-transparent border-t-0 border-x-0 border-b border-white/20 px-0 py-3 text-body-lg focus:ring-0 input-gradient-focus transition-all placeholder:text-white/10" placeholder="john@example.com" required type="email" />
</div>
<div className="relative group">
<label className="font-label-sm text-label-sm text-on-surface-variant block mb-2 uppercase tracking-widest">Message</label>
<textarea className="w-full bg-transparent border-t-0 border-x-0 border-b border-white/20 px-0 py-3 text-body-lg focus:ring-0 input-gradient-focus transition-all placeholder:text-white/10 resize-none" placeholder="Tell me about your vision..." required rows={4}></textarea>
</div>
<div className="flex items-center gap-6 mt-4">
<button className="glow-button bg-primary-container text-on-primary-container px-10 py-4 rounded-full font-bold text-lg flex items-center gap-2 group" type="submit">
                                Send Message
                                <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">send</span>
</button>
</div>
</form>
</div>

<div className="lg:col-span-5 flex flex-col gap-gutter">

<div className="glass-card p-8 rounded-xl flex flex-col gap-6">
<div className="flex flex-col gap-2">
<span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest">Digital Presence</span>
<h3 className="font-headline-md text-headline-md">Connect directly</h3>
</div>
<div className="flex flex-col gap-4">
<a className="group flex items-center justify-between p-4 rounded-lg bg-white/5 hover:bg-white/10 transition-colors border border-white/5" href="mailto:hello@shayak.dev">
<div className="flex items-center gap-4">
<div className="w-12 h-12 rounded-full bg-surface-container-highest flex items-center justify-center text-primary">
<span className="material-symbols-outlined">mail</span>
</div>
<div>
<p className="font-label-sm text-label-sm text-on-surface-variant">Email</p>
<p className="font-body-md text-body-md font-medium">hello@shayak.dev</p>
</div>
</div>
<span className="material-symbols-outlined text-white/20 group-hover:text-primary transition-colors">arrow_forward</span>
</a>
<a className="group flex items-center justify-between p-4 rounded-lg bg-white/5 hover:bg-white/10 transition-colors border border-white/5" href="#">
<div className="flex items-center gap-4">
<div className="w-12 h-12 rounded-full bg-surface-container-highest flex items-center justify-center text-primary">
<span className="material-symbols-outlined" data-weight="fill">link</span>
</div>
<div>
<p className="font-label-sm text-label-sm text-on-surface-variant">LinkedIn</p>
<p className="font-body-md text-body-md font-medium">shayakmaity</p>
</div>
</div>
<span className="material-symbols-outlined text-white/20 group-hover:text-primary transition-colors">arrow_forward</span>
</a>
<a className="group flex items-center justify-between p-4 rounded-lg bg-white/5 hover:bg-white/10 transition-colors border border-white/5" href="#">
<div className="flex items-center gap-4">
<div className="w-12 h-12 rounded-full bg-surface-container-highest flex items-center justify-center text-primary">
<span className="material-symbols-outlined">terminal</span>
</div>
<div>
<p className="font-label-sm text-label-sm text-on-surface-variant">GitHub</p>
<p className="font-body-md text-body-md font-medium">smaity-dev</p>
</div>
</div>
<span className="material-symbols-outlined text-white/20 group-hover:text-primary transition-colors">arrow_forward</span>
</a>
</div>
</div>

<div className="glass-card p-6 rounded-xl flex items-center gap-4 border-l-4 border-l-primary-container">
<div className="w-3 h-3 rounded-full bg-primary-container animate-pulse shadow-[0_0_10px_#00f0ff]"></div>
<p className="font-body-md text-body-md">Currently available for <span className="text-primary font-bold">Q3 2024</span> projects.</p>
</div>

<div className="p-8 border border-white/5 rounded-xl bg-surface-container-lowest italic text-on-surface-variant">
                        "Engineering is the art of organizing design to solve problems with precision and scalability."
                    </div>
</div>
</div>
</div>

      </main>
      <Footer />
    </>
  );
}