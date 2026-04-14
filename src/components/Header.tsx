import { useState } from "react";
import { Phone, Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import ContactPopup from "./ContactPopup";
import logo from "@/assets/logo.png";

const navItems = [
  { label: "Home", path: "/" },
  { label: "About Us", path: "/about-us" },
  { label: "Our Services", path: "/our-services" },
  { label: "Gallery", path: "/gallery" },
  { label: "Spa Packages", path: "/spa-packages" },
  { label: "Service Areas", path: "/service-areas" },
  { label: "FAQ", path: "/faq" },
  { label: "Contact Us", path: "__popup__" },
  { label: "Book Appointment", path: "/book-appointment" },
];

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const location = useLocation();

  return (
    <>
      <header className="sticky top-0 z-50">
        <div className="spa-topbar py-2 text-center text-sm">
          <a href="tel:+918448186555" className="flex items-center justify-center gap-2">
            <Phone className="w-4 h-4" /> +91-8448186555
          </a>
        </div>

        <nav className="bg-background shadow-md">
          <div className="container mx-auto px-4 flex items-center justify-between py-3">
            <Link to="/" className="flex items-center gap-2">
              <img src={logo} alt="Miraz Luxury Spa" className="w-14 h-14 rounded-full border-2 border-primary p-0.5 object-contain" />
            </Link>

            <a
              href="tel:+918448186555"
              className="md:hidden w-12 h-12 rounded-full bg-spa-green flex items-center justify-center"
            >
              <Phone className="w-6 h-6 text-background" />
            </a>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden ml-2 p-2"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
            </button>

            <div className="hidden md:flex items-center gap-5">
              {navItems.map((item) =>
                item.path === "__popup__" ? (
                  <button
                    key={item.label}
                    onClick={() => setContactOpen(true)}
                    className="text-xs font-body font-bold uppercase tracking-wide transition-colors hover:text-primary text-foreground"
                  >
                    {item.label}
                  </button>
                ) : (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`text-xs font-body font-bold uppercase tracking-wide transition-colors hover:text-primary ${
                      location.pathname === item.path ? "text-primary" : "text-foreground"
                    }`}
                  >
                    {item.label}
                  </Link>
                )
              )}
              <a
                href="tel:+918448186555"
                className="w-10 h-10 rounded-full bg-spa-green flex items-center justify-center"
              >
                <Phone className="w-5 h-5 text-background" />
              </a>
            </div>
          </div>

          {mobileOpen && (
            <div className="md:hidden bg-background border-t border-border px-4 pb-4">
              {navItems.map((item) =>
                item.path === "__popup__" ? (
                  <button
                    key={item.label}
                    onClick={() => { setContactOpen(true); setMobileOpen(false); }}
                    className="block w-full text-left py-3 text-sm font-body font-bold uppercase tracking-wide border-b border-border text-foreground"
                  >
                    {item.label}
                  </button>
                ) : (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setMobileOpen(false)}
                    className={`block py-3 text-sm font-body font-bold uppercase tracking-wide border-b border-border last:border-0 ${
                      location.pathname === item.path ? "text-primary" : "text-foreground"
                    }`}
                  >
                    {item.label}
                  </Link>
                )
              )}
            </div>
          )}
        </nav>
      </header>

      <ContactPopup open={contactOpen} onClose={() => setContactOpen(false)} />
    </>
  );
};

export default Header;