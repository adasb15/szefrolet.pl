import logo from "@/assets/logo-szefrolet.png";

const Footer = () => (
  <footer className="bg-secondary text-foreground/60 py-10">
    <div className="container mx-auto px-4 text-center">
      <img
        src={logo}
        alt="SzefRolet – okna, drzwi i rolety Babiak"
        className="h-20 w-auto mx-auto mb-3"
      />

      <p className="font-semibold text-foreground mb-2">
        SzefRolet – Babiak
      </p>

      <p className="text-sm mb-2">
        Sprzedaż · Montaż · Serwis
      </p>

      <p className="text-sm">
        62-620 Babiak, woj. wielkopolskie
      </p>

      <div className="flex flex-col sm:flex-row justify-center gap-2 sm:gap-6 mt-4 text-sm">
        <a
          href="tel:+48603346417"
          className="hover:text-primary transition-colors"
        >
          +48 603 346 417
        </a>

        <a
          href="mailto:szefrolet.kontakt@gmail.com"
          className="hover:text-primary transition-colors"
        >
          szefrolet.kontakt@gmail.com
        </a>
      </div>

      <p className="text-sm mt-6">
        © {new Date().getFullYear()} SzefRolet
      </p>
    </div>
  </footer>
);

export default Footer;
