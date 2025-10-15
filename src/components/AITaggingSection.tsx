export function AITaggingSection() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 py-20">
      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-8">
            Magic
            <br />
            tagging
            <br />
            with AI
          </h2>
          <p className="text-xl md:text-2xl text-white/70">
            Cosmos uses AI to automatically tag every element, so you don't have to.
            Our AI often knows more about an image than you do.
          </p>
        </div>

        <div className="relative">
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/10">
            <img
              src="https://ext.same-assets.com/3746326191/2042045807.svg"
              alt="Fashion design"
              className="w-full h-80 object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs">
                  issey miyake
                </span>
                <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs">
                  70s fashion
                </span>
                <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs">
                  movement
                </span>
                <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs">
                  fashion
                </span>
                <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs">
                  fashion design
                </span>
                <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs">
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
