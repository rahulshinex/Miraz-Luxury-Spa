import { MapPin } from "lucide-react";

const areas = [
  "Sector 62, 61, 63, 60, 65, 66",
  "Sector 57, 56, 59, 58, 55",
  "Golf Course Extension Road",
  "Golf Course Road",
  "Sushant Lok",
  "DLF Phase 4",
  "Nirvana Country",
  "Sector 50, 51",
  "South City 1",
  "Sohna Road",
  "Mayfield Garden",
];

const ServiceAreas = () => {
  return (
    <div>
      <section className="bg-secondary py-16 text-center">
        <h1 className="font-heading text-4xl font-bold text-secondary-foreground">Spa Near You in Gurugram (All Areas Covered)</h1>
        <p className="text-secondary-foreground/70 mt-2">Home / Service Areas</p>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <h2 className="spa-section-title mb-4">
            Areas We <span className="spa-section-title-accent">Serve</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-12">
            Looking for a spa near me in Gurugram? Miraz Luxury Spa proudly serves clients from all major areas across Gurgaon.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {areas.map((area) => (
              <div key={area} className="flex items-center gap-3 bg-muted rounded-lg p-4 justify-center">
                <MapPin className="w-5 h-5 text-primary shrink-0" />
                <span className="font-body text-foreground">{area}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="h-96">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3509.4248376237315!2d77.08861697549251!3d28.406435075788952!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d23ae10650913%3A0x69824aaa2e906228!2sMiraz%20Luxury%20Spa!5e0!3m2!1sen!2sin!4v1776143135025!5m2!1sen!2sin"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          title="Miraz Luxury Spa Gurugram service areas map"
        />
      </section>
    </div>
  );
};

export default ServiceAreas;