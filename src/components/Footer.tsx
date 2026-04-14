import { Phone, MapPin, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "@/assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
        <div className="flex flex-col items-center md:items-start">
          <img src={logo} alt="Miraz Luxury Spa" className="w-16 h-16 rounded-full object-cover mb-2" loading="lazy" />
          <h3 className="font-heading text-xl font-bold mb-4">Miraz Luxury Spa</h3>
          <p className="text-sm opacity-80 leading-relaxed">
            Experience the ultimate relaxation and rejuvenation at Miraz Luxury Spa.
            We provide premium spa and massage services in Gurugram.
          </p>
        </div>
        <div className="flex flex-col items-center md:items-start">
          <h3 className="font-heading text-xl font-bold mb-4">Quick Links</h3>
          <div className="flex flex-col gap-2 text-sm opacity-80">
            <Link to="/" className="hover:text-primary transition-colors">Home</Link>
            <Link to="/about-us" className="hover:text-primary transition-colors">About Us</Link>
            <Link to="/our-services" className="hover:text-primary transition-colors">Our Services</Link>
            <Link to="/gallery" className="hover:text-primary transition-colors">Gallery</Link>
            <Link to="/book-appointment" className="hover:text-primary transition-colors">Book Appointment</Link>
          </div>
        </div>
        <div className="flex flex-col items-center md:items-start">
          <h3 className="font-heading text-xl font-bold mb-4">Contact Info</h3>
          <div className="flex flex-col gap-3 text-sm opacity-80">
            <a href="tel:+918448186555" className="flex items-center md:items-start gap-2 justify-center md:justify-start">
              <Phone className="w-4 h-4 mt-0.5 shrink-0" />
              +91-8448186555
            </a>
            <div className="flex items-center md:items-start gap-2 justify-center md:justify-start">
              <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
              <span>Building No.1, 3rd Floor, Main, CRPF Rd, beside Kyma BYOB, Sector 62, Gurugram, Haryana 122098</span>
            </div>
            <a href="mailto:info@mirazluxuryspa.com" className="flex items-center md:items-start gap-2 justify-center md:justify-start">
              <Mail className="w-4 h-4 mt-0.5 shrink-0" />
              info@mirazluxuryspa.com
            </a>
            <p>Monday – Sunday: 24 Hours Open</p>
          </div>
        </div>
      </div>
      <div className="border-t border-background/10 py-4 text-center text-xs opacity-60">
        <p>© {new Date().getFullYear()} Miraz Luxury Spa. All Rights Reserved.</p>
        <p className="mt-1">
          Managed By{" "}
          <a
            href="https://www.sharkdigitalhub.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline text-cyan-300 hover:text-cyan-300 transition-colors"
          >
            Shark Digital Hub
          </a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
