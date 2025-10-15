"use client";

export function WelcomeSection() {
  const clusters = [
    {
      title: "Film Diary",
      author: "@joannahalpin",
      image: "https://ext.same-assets.com/3746326191/2758522749.svg",
    },
    {
      title: "Excerpts",
      author: "@mathilde",
      image: "https://ext.same-assets.com/3746326191/3080869014.svg",
    },
    {
      title: "Exø",
      author: "@losingmyego",
      image: "https://ext.same-assets.com/3746326191/1047767517.svg",
    },
    {
      title: "Just Like Flowers",
      author: "@sabini",
      image: "https://ext.same-assets.com/3746326191/749131065.svg",
    },
    {
      title: "Design",
      author: "@alexisfoucault",
      image: "https://ext.same-assets.com/3746326191/1024638486.svg",
    },
    {
      title: "Sit",
      author: "@ryanbelk",
      image: "https://ext.same-assets.com/3746326191/3439436369.svg",
    },
    {
      title: "Editorial",
      author: "@krystynapy",
      image: "https://ext.same-assets.com/3746326191/679429036.svg",
    },
    {
      title: "Planetary Files",
      author: "@mel",
      image: "https://ext.same-assets.com/3746326191/453131381.svg",
    },
  ];

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 py-20">
      <div className="max-w-7xl w-full">
        <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold text-center mb-12">
          Welcome
          <br />
          to
          <br />
          Cosmos
        </h2>

        <p className="text-xl md:text-2xl text-white/70 text-center mb-20 max-w-3xl mx-auto">
          Zero noise or distractions. No likes, comments, or ego. Just pure,
          harmonious expression.
        </p>

        {/* Scrollable carousel */}
        <div className="relative mb-8">
          <div className="text-center text-white/50 mb-4">Drag to explore</div>
          <div className="overflow-x-auto pb-4 scrollbar-hide">
            <div className="flex gap-6 px-4">
              {clusters.map((cluster, i) => (
                <div
                  key={i}
                  className="flex-shrink-0 w-80 bg-white/5 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/10 hover:border-white/30 transition cursor-pointer"
                >
                  <img
                    src={cluster.image}
                    alt={cluster.title}
                    className="w-full h-64 object-cover"
                  />
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-2">{cluster.title}</h3>
                    <p className="text-white/50">By {cluster.author}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
