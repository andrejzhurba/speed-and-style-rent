import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-border bg-secondary">
      <div className="container mx-auto px-4 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link to="/" className="font-display text-2xl font-bold">
              <span className="gold-text">ELITE</span> DRIVE
            </Link>
            <p className="mt-4 font-body text-sm leading-relaxed text-muted-foreground">
              Dubai's premier luxury car rental service. Premium fleet, 24/7 support, and free delivery across Dubai.
            </p>
          </div>

          <div>
            <h4 className="font-display text-lg font-semibold text-foreground">Quick Links</h4>
            <nav className="mt-4 flex flex-col gap-3">
              {[
                { href: "/", label: "Home" },
                { href: "/fleet", label: "Our Fleet" },
                { href: "/about", label: "About Us" },
                { href: "/contact", label: "Contact" },
              ].map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="font-body text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h4 className="font-display text-lg font-semibold text-foreground">Categories</h4>
            <nav className="mt-4 flex flex-col gap-3">
              {["Sports", "Convertible", "Luxury", "SUV"].map((cat) => (
                <Link
                  key={cat}
                  to={`/fleet?category=${cat.toLowerCase()}`}
                  className="font-body text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  {cat} Cars
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h4 className="font-display text-lg font-semibold text-foreground">Contact</h4>
            <div className="mt-4 flex flex-col gap-3">
              <a href="tel:+971545199543" className="flex items-center gap-2 font-body text-sm text-muted-foreground transition-colors hover:text-primary">
                <Phone className="h-4 w-4 text-primary" /> +971 54 519 9543
              </a>
              <a href="mailto:info@elitedrive.ae" className="flex items-center gap-2 font-body text-sm text-muted-foreground transition-colors hover:text-primary">
                <Mail className="h-4 w-4 text-primary" /> info@elitedrive.ae
              </a>
              <span className="flex items-center gap-2 font-body text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 text-primary" /> Dubai, UAE
              </span>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-8 text-center">
          <p className="font-body text-xs text-muted-foreground">
            © {new Date().getFullYear()} Elite Drive. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
