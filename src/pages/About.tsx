import welcomeImg from "@/assets/welcome-spa.jpg";
import gallery4 from "@/assets/gallery-4.webp";
import { Sparkles, Leaf, Users, ShieldCheck } from "lucide-react";

const About = () => {
  return (
    <div>
      <section className="bg-secondary py-16 text-center">
        <h1 className="font-heading text-4xl font-bold text-secondary-foreground">About Miraz Luxury Spa</h1>
        <p className="text-secondary-foreground/70 mt-2">Home / About Us</p>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="flex flex-col md:flex-row gap-10 items-center">
            <img src={welcomeImg} alt="About best spa in Gurugram" className="w-full md:w-1/2 rounded-lg shadow-lg" loading="lazy" width={800} height={600} />
            <div className="text-center md:text-left">
              <h2 className="spa-section-title mb-4">
                Welcome to <span className="spa-section-title-accent">Miraz</span> Luxury Spa
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Miraz Luxury Spa is a leading luxury wellness spa in Gurgaon, offering premium spa services with a focus on relaxation, rejuvenation, and customer satisfaction. We are known as a top spa in Gurugram for our professional staff, modern facilities, and personalized care.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Located in Sector 62, Gurugram, our spa offers a complete range of services including full body massage in Gurgaon, couple spa packages, steam bath, sauna, jacuzzi, and much more. Whether you're looking for a relaxing spa in Gurgaon or need deep tissue therapy, we have it all.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Our team of trained and certified professionals ensures that every treatment is delivered with the utmost care, using premium products and techniques refined over years of practice. We are open 24 hours, Monday to Sunday.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="flex flex-col md:flex-row-reverse gap-10 items-center">
            <img src={gallery4} alt="Our Mission luxury spa Gurgaon" className="w-full md:w-1/2 rounded-lg shadow-lg" loading="lazy" width={800} height={600} />
            <div className="text-center md:text-left">
              <h2 className="spa-section-title mb-4">Our <span className="spa-section-title-accent">Mission</span></h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Our mission is to provide a sanctuary of peace and relaxation where our clients can escape from the stresses of daily life and rejuvenate their mind, body, and spirit.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We are committed to delivering exceptional spa experiences using natural and herbal products, combined with expert techniques from around the world, all at affordable prices. As the best spa in Gurgaon, we strive to exceed expectations every single time.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="spa-section-title mb-12">Our <span className="spa-section-title-accent">Values</span></h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {[
              { icon: Sparkles, title: "Excellence", desc: "Delivering the highest quality spa services in Gurugram" },
              { icon: Leaf, title: "Natural Care", desc: "Using herbal and organic products for every treatment" },
              { icon: Users, title: "Customer First", desc: "Your satisfaction and comfort is our top priority" },
              { icon: ShieldCheck, title: "Trust & Safety", desc: "Maintaining the highest hygiene and safety standards" },
            ].map((v) => (
              <div key={v.title} className="flex flex-col items-center">
                <div className="spa-icon-circle mb-4">
                  <v.icon className="w-8 h-8" />
                </div>
                <h3 className="font-heading font-bold text-lg mb-2">{v.title}</h3>
                <p className="text-muted-foreground text-sm">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;