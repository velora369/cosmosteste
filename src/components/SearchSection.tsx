export function SearchSection() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 py-20">
      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-12 items-center">
        <div className="order-2 md:order-1">
          {/* Search preview */}
          <div className="relative">
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
              <input
                type="text"
                placeholder="isseymiyake"
                className="w-full bg-white/10 border border-white/20 rounded-full px-6 py-4 text-lg focus:outline-none focus:border-white/40 transition"
                defaultValue="isseymiyake"
              />
              <div className="grid grid-cols-3 gap-4 mt-8">
                <img
                  src="https://ext.same-assets.com/3746326191/2708573333.png"
                  alt="Result 1"
                  className="w-full aspect-square object-cover rounded-lg"
                />
                <img
                  src="https://ext.same-assets.com/3746326191/591383027.png"
                  alt="Result 2"
                  className="w-full aspect-square object-cover rounded-lg"
                />
                <img
                  src="https://ext.same-assets.com/3746326191/3275632099.png"
                  alt="Result 3"
                  className="w-full aspect-square object-cover rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="order-1 md:order-2">
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-8">
            Resurface
            <br />
            inspiration
            <br />
            instantly
          </h2>
          <p className="text-xl md:text-2xl text-white/70">
            Find anything in your library with ease. Your Cosmos is an intelligent
            sanctuary of information, ready to be searched and resurfaced.
          </p>
        </div>
      </div>
    </section>
  );
}
