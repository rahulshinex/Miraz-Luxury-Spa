import gallery1 from "@/assets/gallery-1.webp";
import gallery2 from "@/assets/gallery-2.webp";
import gallery3 from "@/assets/gallery-3.webp";
import gallery4 from "@/assets/gallery-4.webp";
import gallery5 from "@/assets/gallery-5.webp";
import gallery6 from "@/assets/gallery-6.webp";
import gallery7 from "@/assets/gallery-7.webp";
import gallery8 from "@/assets/gallery-8.webp";

const images = [
  { src: gallery1, alt: "Spa washroom with marble interiors" },
  { src: gallery2, alt: "Spa reception desk with warm lighting" },
  { src: gallery3, alt: "Miraz Luxury Spa building exterior" },
  { src: gallery4, alt: "Spa lobby with gold accents and reception" },
  { src: gallery5, alt: "Massage room with artistic wall and shower" },
  { src: gallery6, alt: "Spa room with jacuzzi bathtub" },
  { src: gallery7, alt: "Massage room with jali partition and shower" },
  { src: gallery8, alt: "Premium massage room with marble bed" },
];

const Gallery = () => {
  return (
    <div>
      <section className="bg-secondary py-16 text-center">
        <h1 className="font-heading text-4xl font-bold text-secondary-foreground">Gallery</h1>
        <p className="text-secondary-foreground/70 mt-2">Home / Gallery</p>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="spa-section-title text-center mb-12">
            Our <span className="spa-section-title-accent">Gallery</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {images.map((img, i) => (
              <div key={i} className="overflow-hidden rounded-lg shadow-md group">
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                  loading="lazy"
                  width={800}
                  height={600}
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Gallery;
