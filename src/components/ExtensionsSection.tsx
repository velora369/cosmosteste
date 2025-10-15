export function ExtensionsSection() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 py-20">
      <div className="max-w-6xl w-full">
        <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold text-center mb-20">
          Save
          <br />
          from
          <br />
          anywhere
          <br />
          with our
          <br />
          extensions
        </h2>

        <div className="flex flex-wrap items-center justify-center gap-6 mb-16">
          <div className="flex items-center gap-3 bg-white/5 backdrop-blur-sm rounded-full px-8 py-4 hover:bg-white/10 transition cursor-pointer">
            <img
              src="https://ext.same-assets.com/3746326191/1460046768.svg"
              alt="Chrome"
              className="w-8 h-8"
            />
            <span className="text-xl">Chrome</span>
          </div>

          <div className="flex items-center gap-3 bg-white/5 backdrop-blur-sm rounded-full px-8 py-4 hover:bg-white/10 transition cursor-pointer">
            <img
              src="https://ext.same-assets.com/3746326191/4051292291.svg"
              alt="Safari"
              className="w-8 h-8"
            />
            <span className="text-xl">Safari</span>
          </div>

          <div className="flex items-center gap-3 bg-white/5 backdrop-blur-sm rounded-full px-8 py-4 hover:bg-white/10 transition cursor-pointer">
            <img
              src="https://ext.same-assets.com/3746326191/1001887105.svg"
              alt="iOS"
              className="w-8 h-8"
            />
            <span className="text-xl">iOS</span>
          </div>
        </div>

        {/* Context Menu Preview */}
        <div className="relative max-w-4xl mx-auto">
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
            <div className="bg-white rounded-lg p-4 text-black text-sm space-y-2">
              <div className="py-2 px-3 hover:bg-gray-100 rounded cursor-pointer">
                Open Image in New Tab
              </div>
              <div className="py-2 px-3 hover:bg-gray-100 rounded cursor-pointer">
                Save Image As
              </div>
              <div className="py-2 px-3 hover:bg-gray-100 rounded cursor-pointer">
                Copy Image
              </div>
              <div className="py-2 px-3 bg-blue-50 rounded cursor-pointer flex items-center gap-2 font-medium">
                <img
                  src="https://ext.same-assets.com/3746326191/3230009351.svg"
                  alt="Cosmos"
                  className="w-5 h-5"
                />
                Save To Cosmos
              </div>
              <div className="py-2 px-3 hover:bg-gray-100 rounded cursor-pointer">
                Inspect
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
