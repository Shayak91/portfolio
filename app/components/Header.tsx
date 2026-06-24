import Link from 'next/link';

export default function Header() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-surface/60 backdrop-blur-xl border-b border-white/10">
<nav className="flex justify-between items-center max-w-[1200px] mx-auto px-margin-mobile h-20">
<div className="font-headline-md text-headline-md font-bold text-primary">SM</div>
<div className="hidden md:flex gap-8 items-center">
<Link className="text-primary font-bold border-b-2 border-primary pb-1 font-body-md text-body-md" href="/">Home</Link>
<Link className="text-on-surface-variant hover:text-primary transition-colors font-body-md text-body-md" href="/about">About</Link>
<Link className="text-on-surface-variant hover:text-primary transition-colors font-body-md text-body-md" href="/work">Work</Link>
<Link className="text-on-surface-variant hover:text-primary transition-colors font-body-md text-body-md" href="/skills">Skills</Link>
<Link className="text-on-surface-variant hover:text-primary transition-colors font-body-md text-body-md" href="/contact">Contact</Link>
</div>
<button className="bg-primary-container text-on-primary-container px-6 py-2 rounded-full font-bold hover:opacity-80 transition-opacity active:scale-95 duration-200">
                Resume
            </button>
</nav>
</header>
  );
}