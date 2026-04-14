import { CheckCircle } from "lucide-react";

const packages = [
  { title: "Full Body Massage + Steam", desc: "Complete relaxation with a full body massage followed by a rejuvenating steam bath session." },
  { title: "Couple Spa Package with Jacuzzi", desc: "A romantic couple spa experience with private jacuzzi, perfect for bonding and relaxation." },
  { title: "Luxury Spa Combo Deals", desc: "Combine multiple therapies at discounted rates — massage, scrub, steam, and more." },
  { title: "Relaxation Therapy Packages", desc: "Customized therapy packages for stress relief, pain management, and total body rejuvenation." },
];

const targetKeywords = [
  "cheap and best spa in gurgaon",
  "spa deals near me",
  "spa discounts gurgaon",
  "affordable spa packages gurugram",
];

const handleBookWhatsApp = (packageName: string) => {
  const text = `Hi, I'm interested in the ${packageName} at Miraz Luxury Spa.`;
  window.open(`https://wa.me/918448186555?text=${encodeURIComponent(text)}`, "_blank");
};

const SpaPackages = () => {
  return (
    <div>
      <section className="bg-secondary py-16 text-center">
        <h1 className="font-heading text-4xl font-bold text-secondary-foreground">Affordable Spa Packages in Gurugram</h1>
        <p className="text-secondary-foreground/70 mt-2">Home / Spa Packages</p>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h2 className="spa-section-title mb-4">
            Best <span className="spa-section-title-accent">Spa Offers</span> in Gurgaon
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-12">
            Enjoy the best spa offers in Gurgaon with our exclusive packages. Whether you're looking for a cheap and best spa in Gurgaon or premium luxury deals, we have something for everyone.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {packages.map((pkg) => (
              <div key={pkg.title} className="spa-card p-8 text-center">
                <h3 className="font-heading text-xl font-bold mb-3">{pkg.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">{pkg.desc}</p>
                <button
                  onClick={() => handleBookWhatsApp(pkg.title)}
                  className="inline-flex items-center gap-2 bg-[hsl(var(--spa-green))] text-primary-foreground px-6 py-3 rounded-full font-body font-bold text-sm uppercase tracking-wider hover:opacity-90 transition-opacity"
                >
                  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  Book Now
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4 max-w-2xl text-center">
          <h2 className="spa-section-title mb-8">People Also <span className="spa-section-title-accent">Search For</span></h2>
          <div className="space-y-3">
            {targetKeywords.map((kw) => (
              <div key={kw} className="flex items-center gap-3 justify-center">
                <CheckCircle className="w-5 h-5 text-primary shrink-0" />
                <span className="font-body text-foreground capitalize">{kw}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default SpaPackages;