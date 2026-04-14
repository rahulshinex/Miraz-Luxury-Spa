import logo from "@/assets/logo.png";
import swedishImg from "@/assets/swedish-massage.jpg";
import aromaImg from "@/assets/aroma-therapy.jpg";
import balineseImg from "@/assets/balinese-massage.jpg";
import signatureImg from "@/assets/signature-massage.jpg";
import thaiImg from "@/assets/thai-massage.jpg";
import deepTissueImg from "@/assets/deep-tissue-massage.jpg";
import shoulderNeckImg from "@/assets/shoulder-neck-massage.jpg";
import fullBodyImg from "@/assets/full-body-massage.jpg";
import hotStoneImg from "@/assets/hot-stone-massage.jpg";
import coupleImg from "@/assets/couple-massage.jpg";

const massageServices = [
  { title: "Swedish Massage in Gurgaon", image: swedishImg, desc: "This massage is exceptionally beneficial for relaxing the entire body by rubbing the muscles with long gliding strokes in the direction of blood returning to the heart." },
  { title: "Deep Tissue Massage Gurgaon", image: deepTissueImg, desc: "Targets the deeper layers of muscle and connective tissue using slow, firm strokes. Ideal for chronic pain, muscle knots, and recovery from injuries." },
  { title: "Aroma Therapy Massage Gurgaon", image: aromaImg, desc: "Massage oil blended with all-natural essential oils. These essential oil blends assist in realigning your chakra energy zones for complete relaxation." },
  { title: "Thai Massage Gurgaon", image: thaiImg, desc: "An ancient healing system combining acupressure, Indian Ayurvedic principles, and assisted yoga postures. It helps improve flexibility and boost energy levels." },
  { title: "Hot Stone Massage Gurgaon", image: hotStoneImg, desc: "Smooth, heated stones are placed on specific points of your body to ease muscle tension, improve blood flow, and promote deep relaxation and healing." },
  { title: "Balinese Massage", image: balineseImg, desc: "A traditional Indonesian massage combining gentle stretches, acupressure, reflexology and aromatherapy to stimulate the flow of blood, oxygen and energy." },
  { title: "Shoulder & Neck Massage", image: shoulderNeckImg, desc: "Focused therapy targeting tension in the neck, shoulders and upper back. Perfect for relieving stress, headaches, and stiffness caused by long working hours." },
  { title: "Signature Body Massage", image: signatureImg, desc: "Most skilled professionals create an immersive experience with premium oil, balm & steam. Relaxation for your body and elevation for your soul." },
  { title: "Full Body Massage Gurgaon", image: fullBodyImg, desc: "A complete head-to-toe relaxation experience using premium oils and expert techniques. Relieves stress, improves circulation, and rejuvenates your entire body." },
  { title: "Couple Spa in Gurgaon", image: coupleImg, desc: "Share a relaxing experience with your partner in a beautifully decorated private suite. Both receive simultaneous massages for the ultimate bonding experience." },
];

const bodyTreatments = [
  "Full Body Scrub (Body Polishing)", "Body Wrap (Chocolate / Herbal / Mud)", "Detan Body Treatment",
  "Skin Brightening Treatment", "Anti-Cellulite Therapy", "Body Bleach",
];

const wellnessTherapies = [
  "Steam Bath", "Sauna Bath", "Jacuzzi Bath", "Herbal Steam Therapy",
  "Detox Therapy", "Stress Relief Therapy", "Pain Relief Therapy",
  "Ayurvedic Therapy", "Hammam Therapy",
];

const premiumPackages = [
  "Couple Spa in Gurgaon", "Luxury Spa Packages", "Full Body Relaxation Package", "VIP Room Spa Services",
];

const handleBookWhatsApp = (serviceName: string) => {
  const text = `Hi, I'd like to book a ${serviceName} at Miraz Luxury Spa.`;
  window.open(`https://wa.me/918448186555?text=${encodeURIComponent(text)}`, "_blank");
};

const Services = () => {
  return (
    <div>
      <section className="bg-secondary py-16 text-center">
        <h1 className="font-heading text-4xl font-bold text-secondary-foreground">Professional Spa Services in Gurugram</h1>
        <p className="text-secondary-foreground/70 mt-2">Home / Our Services</p>
      </section>

      <section className="py-16 text-center">
        <div className="container mx-auto px-4">
          <h2 className="spa-section-title mb-2">
            Our <span className="spa-section-title-accent">Services</span>
          </h2>
          <img src={logo} alt="Miraz Luxury Spa" className="w-16 h-16 mx-auto my-4 object-contain" loading="lazy" />
          <p className="text-muted-foreground max-w-2xl mx-auto">
            At Miraz Luxury Spa, we offer a wide range of body massage and spa services in Gurgaon designed for relaxation, stress relief, and rejuvenation.
          </p>
        </div>
      </section>

      {/* Massage Services */}
      <section className="pb-16">
        <div className="container mx-auto px-4 max-w-4xl space-y-16">
          <h2 className="spa-section-title text-center mb-8">⭐ Massage <span className="spa-section-title-accent">Services</span></h2>
          {massageServices.map((s) => (
            <div key={s.title} className="spa-card text-center">
              <img src={s.image} alt={s.title} className="w-full h-64 object-cover" loading="lazy" width={800} height={600} />
              <div className="spa-service-badge py-3">{s.title}</div>
              <div className="p-6">
                <p className="text-muted-foreground leading-relaxed mb-6">{s.desc}</p>
                <button
                  onClick={() => handleBookWhatsApp(s.title)}
                  className="inline-flex items-center gap-2 bg-[hsl(var(--spa-green))] text-primary-foreground px-8 py-3 rounded-full font-body font-bold text-sm uppercase tracking-wider hover:opacity-90 transition-opacity"
                >
                  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  Book via WhatsApp
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Body Treatments */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <h2 className="spa-section-title mb-8">🌿 Body <span className="spa-section-title-accent">Treatments</span></h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {bodyTreatments.map((t) => (
              <div key={t} className="bg-background rounded-lg p-4 shadow-sm font-body text-foreground">{t}</div>
            ))}
          </div>
        </div>
      </section>

      {/* Wellness Therapies */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <h2 className="spa-section-title mb-8">🧖 Wellness <span className="spa-section-title-accent">Therapies</span></h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {wellnessTherapies.map((t) => (
              <div key={t} className="bg-muted rounded-lg p-4 shadow-sm font-body text-foreground">{t}</div>
            ))}
          </div>
        </div>
      </section>

      {/* Premium Packages */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <h2 className="spa-section-title mb-8">💑 Premium <span className="spa-section-title-accent">Packages</span></h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {premiumPackages.map((t) => (
              <div key={t} className="bg-background rounded-lg p-4 shadow-sm font-body text-foreground font-bold">{t}</div>
            ))}
          </div>
          <button
            onClick={() => handleBookWhatsApp("Premium Package")}
            className="mt-8 inline-flex items-center gap-2 bg-[hsl(var(--spa-green))] text-primary-foreground px-8 py-3 rounded-full font-body font-bold text-sm uppercase tracking-wider hover:opacity-90 transition-opacity"
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Book Package via WhatsApp
          </button>
        </div>
      </section>
    </div>
  );
};

export default Services;