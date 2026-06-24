export default function Footer() {
  return (
    <footer className="bg-surface-container-lowest border-t border-white/10 pt-20 pb-10 px-margin-mobile">
      <div className="flex flex-col items-center gap-8 max-w-[1200px] mx-auto px-margin-mobile text-center">
        <div className="font-headline-md text-headline-md text-primary font-bold">SM</div>
        <div className="flex gap-12">
          <a className="text-on-surface-variant hover:text-primary transition-colors font-body-md text-body-md" href="https://www.linkedin.com/in/shayak-maity-12b24b312/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a className="text-on-surface-variant hover:text-primary transition-colors font-body-md text-body-md" href="https://github.com/Shayak91" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a className="text-on-surface-variant hover:text-primary transition-colors font-body-md text-body-md" href="mailto:[EMAIL_ADDRESS]">[shayakofficial91@gmail.com]</a>
        </div>
        <p className="font-body-md text-body-md text-on-surface-variant opacity-60">
          © 2026 Shayak Maity. Built with high-tech precision.
        </p>
      </div>
    </footer>
  );
}