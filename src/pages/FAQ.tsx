import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  { q: "What are the working hours of Miraz Luxury Spa?", a: "We are open 24 hours a day, 7 days a week — Monday to Sunday. You can visit us or book an appointment anytime." },
  { q: "Where is Miraz Luxury Spa located?", a: "We are located at Building No.1, 3rd Floor, Main CRPF Rd, beside Kyma BYOB, Sector 62, Gurugram, Haryana 122098. We are near Golf Course Extension Road and Sohna Road." },
  { q: "What types of massages do you offer?", a: "We offer Swedish Massage, Deep Tissue Massage, Aroma Therapy, Thai Massage, Hot Stone Massage, Balinese Massage, Signature Body Massage, Full Body Massage, Shoulder & Neck Massage, Couple Spa, and many more." },
  { q: "Do you offer couple spa services?", a: "Yes! We have dedicated couple spa packages with private VIP rooms and jacuzzi facilities for a romantic and relaxing experience." },
  { q: "How can I book an appointment?", a: "You can book via WhatsApp by clicking the WhatsApp button on our website, or call us directly at +91-8448186555. All bookings are confirmed instantly via WhatsApp." },
  { q: "Do you have steam, sauna, and jacuzzi facilities?", a: "Yes, we offer steam bath, sauna bath, and jacuzzi facilities as part of our wellness therapies and premium packages." },
  { q: "Is Miraz Luxury Spa affordable?", a: "Absolutely! We offer both affordable and premium spa packages to suit every budget. Check our Spa Packages page for the latest deals and combo offers." },
  { q: "Do you serve areas outside Sector 62?", a: "Yes, we serve clients from all across Gurugram including Sector 61, 63, 57, 56, Golf Course Road, Golf Course Extension Road, DLF Phase 4, Sushant Lok, Sohna Road, Nirvana Country, and more." },
  { q: "Are your therapists certified and professional?", a: "Yes, all our therapists are professionally trained and certified. We maintain the highest standards of hygiene, safety, and professionalism." },
  { q: "Do you offer body treatments and wellness therapies?", a: "Yes, in addition to massages, we offer body scrubs, body wraps, detan treatments, skin brightening, anti-cellulite therapy, detox therapy, Ayurvedic therapy, Hammam therapy, and more." },
];

const FAQ = () => {
  return (
    <div>
      <section className="bg-secondary py-16 text-center">
        <h1 className="font-heading text-4xl font-bold text-secondary-foreground">Frequently Asked Questions</h1>
        <p className="text-secondary-foreground/70 mt-2">Home / FAQ</p>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="spa-section-title text-center mb-10">
            Got <span className="spa-section-title-accent">Questions?</span>
          </h2>
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`faq-${i}`} className="bg-background rounded-lg shadow-sm border border-border px-6">
                <AccordionTrigger className="font-heading font-bold text-left text-base">{faq.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground font-body leading-relaxed">{faq.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section className="py-16 bg-muted text-center">
        <div className="container mx-auto px-4">
          <h2 className="spa-section-title mb-4">Still Have <span className="spa-section-title-accent">Questions?</span></h2>
          <p className="text-muted-foreground mb-6">Contact us directly via WhatsApp or call for instant assistance.</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a href="tel:+918448186555" className="spa-btn-primary">Call Now</a>
            <a
              href="https://wa.me/918448186555?text=Hi%2C%20I%20have%20a%20question%20about%20Miraz%20Luxury%20Spa."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[hsl(var(--spa-green))] text-primary-foreground px-8 py-3 rounded-full font-body font-bold text-sm uppercase tracking-wider hover:opacity-90 transition-opacity"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              WhatsApp Us
            </a>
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
          title="Miraz Luxury Spa Location Map"
        />
      </section>
    </div>
  );
};

export default FAQ;