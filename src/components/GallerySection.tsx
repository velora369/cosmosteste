export function GallerySection() {
  const images = [
    "https://ext.same-assets.com/3746326191/697644982.jpeg",
    "https://ext.same-assets.com/3746326191/1641456225.png",
    "https://ext.same-assets.com/3746326191/2850011933.jpeg",
    "https://ext.same-assets.com/3746326191/2823048928.jpeg",
    "https://ext.same-assets.com/3746326191/4164845564.jpeg",
    "https://ext.same-assets.com/3746326191/2035924955.jpeg",
    "https://ext.same-assets.com/3746326191/3750488204.jpeg",
    "https://ext.same-assets.com/3746326191/4100452206.jpeg",
  ];

  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-20 relative">
      {/* Scattered images */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="grid grid-cols-4 gap-4 p-8 opacity-40">
          {images.map((img, i) => (
            <div
              key={i}
              className="aspect-square overflow-hidden rounded-lg hover:opacity-100 transition"
              style={{
                transform: `rotate(${Math.random() * 20 - 10}deg) translateY(${Math.random() * 100 - 50}px)`,
              }}
            >
              <img src={img} alt="" className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
      </div>

      {/* Quote */}
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <blockquote className="text-3xl md:text-5xl lg:text-6xl font-light italic leading-relaxed">
          "I am always doing things I can't do; that's how I get to do them."
          <footer className="text-2xl md:text-3xl mt-8 not-italic text-white/70">
            — Picasso
          </footer>
        </blockquote>
      </div>
    </section>
  );
}
