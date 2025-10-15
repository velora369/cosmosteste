export function MobileSection() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 py-20">
      <div className="max-w-6xl w-full text-center">
        <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-12">
          Available
          <br />
          on web
          <br />
          and mobile
        </h2>

        <p className="text-xl md:text-2xl text-white/70 mb-12">
          Find inspiration, anywhere it strikes
        </p>

        <button className="px-8 py-4 bg-white text-black rounded-full text-lg font-medium hover:bg-white/90 transition mb-20">
          Download the App
        </button>

        {/* Mobile app previews */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/10">
            <img
              src="https://ext.same-assets.com/3746326191/2009247502.jpeg"
              alt="Mobile app preview 1"
              className="w-full h-[500px] object-cover"
            />
          </div>
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/10">
            <img
              src="https://ext.same-assets.com/3746326191/1731845798.jpeg"
              alt="Mobile app preview 2"
              className="w-full h-[500px] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
