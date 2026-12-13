import { Phone, Mail, MapPin } from "lucide-react";
import type { FormEvent } from "react";

const ContactSection = () => {
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const name = formData.get("name");
    const phone = formData.get("phone");
    const message = formData.get("message");

    const subject = encodeURIComponent("Zapytanie ofertowe – SzefRolet");

    const body = encodeURIComponent(
      `Imię i nazwisko: ${name}\n` +
      `Telefon: ${phone}\n\n` +
      `Wiadomość:\n${message}`
    );

    window.location.href =
      `mailto:szefrolet.kontakt@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section id="kontakt" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-primary font-semibold uppercase tracking-[0.2em] text-sm mb-3">
            Skontaktuj się
          </p>

          <h2 className="font-heading text-3xl md:text-5xl font-bold text-foreground">
            Kontakt
          </h2>

          <p className="text-muted-foreground text-lg mt-4 max-w-2xl mx-auto">
            Potrzebujesz wyceny okien, drzwi, rolet lub moskitier?
            Skontaktuj się z nami i umów pomiar.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          <div>
            <h3 className="font-heading text-2xl font-semibold text-foreground mb-6">
              Napisz do nas
            </h3>

            <form className="space-y-5" onSubmit={handleSubmit}>
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-sm font-medium text-foreground mb-1.5"
                >
                  Imię i nazwisko
                </label>

                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  className="w-full px-4 py-3 rounded-md border border-border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                  placeholder="Jan Kowalski"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-phone"
                  className="block text-sm font-medium text-foreground mb-1.5"
                >
                  Telefon
                </label>

                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  required
                  className="w-full px-4 py-3 rounded-md border border-border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                  placeholder="+48 123 456 789"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-foreground mb-1.5"
                >
                  Wiadomość
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  className="w-full px-4 py-3 rounded-md border border-border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
                  placeholder="Opisz, czego potrzebujesz..."
                />
              </div>

              <button
                type="submit"
                className="bg-primary text-primary-foreground px-8 py-3.5 rounded-md font-semibold hover:bg-primary/90 transition-colors w-full sm:w-auto"
              >
                Otwórz wiadomość e-mail
              </button>

              <p className="text-xs text-muted-foreground">
                Formularz otworzy wiadomość w Twoim programie pocztowym.
              </p>
            </form>
          </div>

          <div className="space-y-8 lg:pt-10">
            <div>
              <h3 className="font-heading text-2xl font-semibold text-foreground mb-2">
                SzefRolet – Babiak
              </h3>

              <p className="text-muted-foreground leading-relaxed">
                Sprzedaż, montaż i serwis okien, drzwi, rolet
                zewnętrznych i wewnętrznych, plis oraz moskitier.
              </p>
            </div>

            {/* Telefon */}
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <Phone className="w-5 h-5" />
              </div>

              <div>
                <h4 className="font-semibold text-foreground mb-1">
                  Telefon
                </h4>

                <a
                  href="tel:+48603346417"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  +48 603 346 417
                </a>
              </div>
            </div>

            {/* E-mail */}
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <Mail className="w-5 h-5" />
              </div>

              <div>
                <h4 className="font-semibold text-foreground mb-1">
                  E-mail
                </h4>

                <a
                  href="mailto:szefrolet.kontakt@gmail.com"
                  className="text-muted-foreground hover:text-primary transition-colors break-all"
                >
                  szefrolet.kontakt@gmail.com
                </a>
              </div>
            </div>

            {/* Lokalizacja */}
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <MapPin className="w-5 h-5" />
              </div>

              <div>
                <h4 className="font-semibold text-foreground mb-1">
                  Lokalizacja
                </h4>

                <p className="text-muted-foreground">
                  62-620 Babiak
                </p>

                <p className="text-muted-foreground">
                  Powiat kolski, woj. wielkopolskie
                </p>
              </div>
            </div>

            {/* Obszar działania */}
            <div className="border-t border-border pt-6">
              <h4 className="font-semibold text-foreground mb-2">
                Obszar działania
              </h4>

              <p className="text-muted-foreground leading-relaxed">
                Obsługujemy klientów z Babiaka, Koła, Sompolna, Kutna, Włocławka oraz
                okolicznych miejscowości. Zapewniamy dojazd do
                klienta, pomiar, indywidualną wycenę i montaż.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
