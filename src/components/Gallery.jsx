
import { useState } from "react";
import { X, Maximize2 } from "lucide-react";

const images = [
  {
    src: "/Chimney Repair2.jpeg",
    title: "Chimney Repair"
  },
  {
    src: "/Hob Repair.jpeg",
    title: "Kitchen Hob Service"
  },
  {
    src: "/Chimney Installation.jpeg",
    title: "Chimney Installation"
  },
  {
    src: "/Appliance Maintenance.jpeg",
    title: "Appliance Maintenance"
  },
  {
    src: "/Microwave and Oven.jpeg",
    title: "Microwave Service"
  },
  {
    src: "/Oven2.jpeg",
    title: "Kitchen Appliance Care"
  }
];

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <section id="gallery" className="scroll-mt-20 bg-background px-5 py-10 md:py-14 lg:px-8">

      <div className="mx-auto max-w-7xl">

        <div className="mx-auto mb-10 max-w-2xl text-center">

          <span className="inline-block rounded-full bg-sage px-4 py-2 text-xs font-bold tracking-widest text-primary">
            OUR WORK
          </span>

          <h2 className="mt-5 text-3xl font-extrabold text-text sm:text-4xl">
            A Glimpse of Our Work
          </h2>

          <p className="mt-4 text-sm leading-7 text-muted">
            Take a look at our appliance repair, maintenance
            and installation work.
          </p>

        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:gap-6">

          {images.map((image) => (
            <button
              key={image.src}
              onClick={() => setSelectedImage(image)}
              className="group relative overflow-hidden rounded-2xl bg-sage text-left"
            >

              <img
                src={image.src}
                alt={image.title}
                loading="lazy"
                className="h-48 w-full object-cover transition duration-500 group-hover:scale-110 sm:h-64 lg:h-72"
              />

              <div className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-black/70 via-transparent to-transparent p-4">

                <span className="text-sm font-bold text-white">
                  {image.title}
                </span>

                <Maximize2 size={20} className="text-white" />

              </div>

            </button>
          ))}

        </div>

        <p className="mt-6 text-center text-xs text-muted">
          Replace the sample gallery images with original business photographs.
        </p>

      </div>

      {/* Image Preview */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-5"
          onClick={() => setSelectedImage(null)}
        >

          <button
            onClick={() => setSelectedImage(null)}
            className="absolute right-6 top-6 rounded-full bg-white p-2 text-black"
            aria-label="Close image"
          >
            <X size={24} />
          </button>

          <img
            src={selectedImage.src}
            alt={selectedImage.title}
            className="max-h-[85vh] max-w-full rounded-xl object-contain"
            onClick={(e) => e.stopPropagation()}
          />

        </div>
      )}

    </section>
  );
};

export default Gallery;
