import { Instagram, Twitter, Facebook, Youtube } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-cinema-medium border-t border-cinema-light mt-16">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center space-x-4">
            <a href="https://www.instagram.com/cineemood_" className="text-cinema-text-muted hover:text-cinema-text transition-colors">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="https://x.com/letterboxd" className="text-cinema-text-muted hover:text-cinema-text transition-colors">
              <Twitter className="w-5 h-5" />
            </a>
            <a href="https://web.facebook.com/letterboxd/?_rdc=1&_rdr" className="text-cinema-text-muted hover:text-cinema-text transition-colors">
              <Facebook className="w-5 h-5" />
            </a>
            <a href="https://www.youtube.com/@LetterboxdHQ" className="text-cinema-text-muted hover:text-cinema-text transition-colors">
              <Youtube className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-cinema-light">
          <p className="text-xs text-cinema-text-subtle">
            2025 © CineMood - Todos os direitos reservados
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;