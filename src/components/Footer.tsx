const Footer = () => {
  return (
    <footer className="py-8 bg-primary">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <a href="#" className="font-display text-2xl text-primary-foreground">
            MARWEN<span className="text-secondary">.</span>
          </a>
          <p className="text-primary-foreground/60 text-sm">
            © {new Date().getFullYear()} Marwen Attia. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#about" className="text-primary-foreground/60 hover:text-secondary transition-colors text-sm">
              About
            </a>
            <a href="#experience" className="text-primary-foreground/60 hover:text-secondary transition-colors text-sm">
              Experience
            </a>
            <a href="#contact" className="text-primary-foreground/60 hover:text-secondary transition-colors text-sm">
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
