import { Link } from "react-router-dom";
import { Sparkles, Leaf, Users, ShieldCheck, Flower2, Bath, Award, Heart, CheckCircle, MapPin } from "lucide-react";
import signatureImg from "@/assets/signature-massage.jpg";
import aromaImg from "@/assets/aroma-therapy.jpg";
import swedishImg from "@/assets/swedish-massage.jpg";
import balineseImg from "@/assets/balinese-massage.jpg";
import thaiImg from "@/assets/thai-massage.jpg";
import deepTissueImg from "@/assets/deep-tissue-massage.jpg";
import gallery1 from "@/assets/gallery-1.webp";
import gallery2 from "@/assets/gallery-2.webp";
import gallery3 from "@/assets/gallery-3.webp";
import gallery4 from "@/assets/gallery-4.webp";
import gallery5 from "@/assets/gallery-5.webp";
import gallery6 from "@/assets/gallery-6.webp";
import gallery7 from "@/assets/gallery-7.webp";
import gallery8 from "@/assets/gallery-8.webp";
import heroImg from "@/assets/hero-spa.jpg";
import welcomeImg from "@/assets/welcome-spa.jpg";
import logo from "@/assets/logo.png";

const whyChoosePoints = [
  "Professional & certified therapists",
  "Luxury VIP rooms & hygienic environment",
  "24 Hours Open Spa in Gurugram",
  "Affordable & premium spa packages",
  "Steam, Sauna & Jacuzzi facilities",
];

const features = [
  { icon: Sparkles, title: "Effective Treatments", desc: "Doctor supervised therapy for Stress and Pain Relief" },
  { icon: Leaf, title: "Naturally Spa", desc: "Well equipped Rooms including Bed, Towels, Cupboards & Shower area" },
  { icon: Users, title: "Trained Professionals", desc: "Team is very professional" },
  { icon: ShieldCheck, title: "Safety Standards", desc: "Time tested treatments for total relief from stress, strains and tensions" },
];

const homeServices = [
  { title: "Signature Body Massage", image: signatureImg },
  { title: "Aroma Therapy", image: aromaImg },
  { title: "Swedish Massage", image: swedishImg },
  { title: "Balinese Massage", image: balineseImg },
  { title: "Thai Massage", image: thaiImg },
  { title: "Deep Tissue Massage", image: deepTissueImg },
];

const galleryImages = [
  { src: gallery1, alt: "Luxury spa interior Gurugram" },
  { src: gallery2, alt: "Spa reception Sector 62" },
  { src: gallery3, alt: "Miraz Luxury Spa building" },
  { src: gallery4, alt: "Premium spa lobby" },
  { src: gallery5, alt: "Massage room best spa Gurgaon" },
  { src: gallery6, alt: "Jacuzzi bath spa Gurugram" },
  { src: gallery7, alt: "Relaxation room spa near me" },
  { src: gallery8, alt: "Premium massage room Gurgaon" },
];

const Home = () => {
  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
        <img src={heroImg} alt="Best Luxury Spa in Sector 62 Gurugram" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-foreground/60" />
        <div className="relative z-10 text-center px-6 max-w-3xl animate-fade-in">
          <h1 className="font-heading text-3xl md:text-5xl font-bold text-background leading-tight mb-14">
            Best Luxury Spa in Sector 62, Gurugram  <span className="text-primary">Miraz Luxury Spa</span>
          </h1>
          <p className="text-background/90 text-base md:text-lg mb-16 font-body leading-relaxed">
            Welcome to Miraz Luxury Spa, the most trusted and best spa in Gurugram located in Sector 62. We provide premium wellness and relaxation services including full body massage, couple spa packages.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a href="tel:+918448186555" className="spa-btn-primary">Call Now</a>
            <a
              href="https://wa.me/918448186555?text=Hi%2C%20I%27d%20like%20to%20book%20an%20appointment%20at%20Miraz%20Luxury%20Spa."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[hsl(var(--spa-green))] text-primary-foreground px-8 py-3 rounded-full font-body font-bold text-sm uppercase tracking-wider hover:opacity-90 transition-opacity"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              WhatsApp Booking
            </a>
          </div>
        </div>
      </section>

      {/* Welcome / Intro */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <h2 className="spa-section-title mb-2">
            Welcome to <span className="spa-section-title-accent">Miraz</span> Luxury Spa
          </h2>
          <img src={logo} alt="Miraz Luxury Spa Logo" className="w-16 h-16 mx-auto my-4 object-contain" loading="lazy" />
          <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-10">
            <img src={welcomeImg} alt="Best spa in Gurgaon welcome" className="w-full md:w-1/2 rounded-lg shadow-lg" loading="lazy" width={800} height={600} />
            <div className="text-center md:text-left">
              <p className="text-muted-foreground leading-relaxed mb-4">
                Welcome to Miraz Luxury Spa, the most trusted and best spa in Gurugram located in Sector 62. We provide premium wellness and relaxation services including full body massage in Gurgaon, couple spa packages, and advanced therapies designed to refresh your mind and body.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                If you are searching for a spa near me open now in Gurgaon, your perfect destination is here. Our luxury spa in Gurgaon offers a relaxing spa experience with certified therapists and world-class amenities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4 text-center">
          <h2 className="spa-section-title mb-2">WHY <span className="spa-section-title-accent">CHOOSE US</span></h2>
          <p className="text-muted-foreground mb-10">Best Spa in Gurugram</p>
          <div className="max-w-2xl mx-auto space-y-4">
            {whyChoosePoints.map((point) => (
              <div key={point} className="flex items-center gap-3 justify-center text-left">
                <CheckCircle className="w-5 h-5 text-primary shrink-0" />
                <span className="font-body text-foreground">{point}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((f) => (
              <div key={f.title} className="flex flex-col items-center text-center gap-3">
                <div className="spa-icon-circle shrink-0">
                  <f.icon className="w-8 h-8" />
                </div>
                <h3 className="font-heading font-bold text-lg mb-1">{f.title}</h3>
                <p className="text-muted-foreground text-sm">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Services */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4 text-center">
          <h2 className="spa-section-title mb-2">Our <span className="spa-section-title-accent">Services</span></h2>
          <p className="text-muted-foreground mb-12">Premium spa services in Gurugram for relaxation &amp; rejuvenation</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {homeServices.map((s) => (
              <div key={s.title} className="spa-card group">
                <img src={s.image} alt={`${s.title} in Gurgaon`} className="w-full h-56 object-cover transition-transform duration-300 group-hover:scale-105" loading="lazy" />
                <div className="spa-service-badge text-center py-3">{s.title}</div>
              </div>
            ))}
          </div>
          <Link to="/our-services" className="spa-btn-primary inline-block mt-10">View All Services</Link>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="spa-section-title mb-2">Our <span className="spa-section-title-accent">Gallery</span></h2>
          <p className="text-muted-foreground mb-12">A glimpse of our luxury spa in Gurgaon</p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {galleryImages.map((img, i) => (
              <div key={i} className="overflow-hidden rounded-lg shadow-md group">
                <img src={img.src} alt={img.alt} className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110" loading="lazy" />
              </div>
            ))}
          </div>
          <Link to="/gallery" className="spa-btn-primary inline-block mt-10">View Full Gallery</Link>
        </div>
      </section>

      {/* Location Highlight */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4 text-center">
          <h2 className="spa-section-title mb-6">
            <MapPin className="w-8 h-8 inline-block mr-2 text-primary" />
            Our <span className="spa-section-title-accent">Location</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-4">
            Conveniently located at: <strong>Building No.1, 3rd Floor, Main CRPF Road, Sector 62, Gurugram</strong> (near Golf Course Extension Road &amp; Sohna Road)
          </p>
          <div className="max-w-3xl mx-auto rounded-lg overflow-hidden shadow-lg">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3509.4248376237315!2d77.08861697549251!3d28.406435075788952!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d23ae10650913%3A0x69824aaa2e906228!2sMiraz%20Luxury%20Spa!5e0!3m2!1sen!2sin!4v1776143135025!5m2!1sen!2sin"
              width="100%"
              height="300"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              title="Miraz Luxury Spa Location Sector 62 Gurugram"
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-20 overflow-hidden">
        <img src={heroImg} alt="Relaxing spa in Gurgaon" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-foreground/70" />
        <div className="relative z-10 text-center px-6">
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-background mb-4">
            GIVE YOURSELF A MOMENT OF RELAXATION &amp; HAPPINESS
          </h2>
          <p className="text-background/80 max-w-xl mx-auto mb-8">
            Revitalise your senses and refresh your mind at the best spa in Gurugram. Excellent service, amazing spa amenities. Open 24 hours for your convenience.
          </p>
          <a
            href="https://wa.me/918448186555?text=Hi%2C%20I%27d%20like%20to%20book%20an%20appointment%20at%20Miraz%20Luxury%20Spa."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[hsl(var(--spa-green))] text-primary-foreground px-8 py-3 rounded-full font-body font-bold text-sm uppercase tracking-wider hover:opacity-90 transition-opacity"
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            WhatsApp Booking
          </a>
        </div>
      </section>
    </div>
  );
};

export default Home;