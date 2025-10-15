export function CurateSection() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 py-20">
      <div className="max-w-6xl w-full">
        <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold text-center mb-12">
          Curate
          <br />
          your
          <br />
          inspiration
        </h2>

        <p className="text-xl md:text-2xl text-white/70 text-center mb-20 max-w-3xl mx-auto">
          Organize your elements into clusters that people can follow. Clusters can
          be made private or public, and you can collaborate with others.
        </p>

        {/* Cluster Card Preview */}
        <div className="max-w-3xl mx-auto">
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/10">
            <img
              src="https://ext.same-assets.com/3746326191/3928582369.svg"
              alt="Fashion collection"
              className="w-full h-64 object-cover"
            />
            <div className="p-6">
              <div className="flex flex-wrap gap-2">
                <span className="px-4 py-2 bg-white/10 rounded-full text-sm">
                  issey miyake
                </span>
                <span className="px-4 py-2 bg-white/10 rounded-full text-sm">
                  70s fashion
                </span>
                <span className="px-4 py-2 bg-white/10 rounded-full text-sm">
                  movement
                </span>
                <span className="px-4 py-2 bg-white/10 rounded-full text-sm">
                  fashion
                </span>
                <span className="px-4 py-2 bg-white/10 rounded-full text-sm">
                  fashion design
                </span>
                <span className="px-4 py-2 bg-white/10 rounded-full text-sm">
                  dress
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
