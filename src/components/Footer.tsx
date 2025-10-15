import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-white/10 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Logo */}
          <div>
            <img
              src="https://ext.same-assets.com/3746326191/899402818.svg"
              alt="Cosmos Logo"
              className="h-8 mb-4"
            />
          </div>

          {/* Useful Links */}
          <div>
            <h3 className="font-bold mb-4">Useful</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/manifesto"
                  className="text-white/70 hover:text-white transition"
                >
                  Manifesto
                </Link>
              </li>
              <li>
                <Link
                  href="/careers"
                  className="text-white/70 hover:text-white transition"
                >
                  Careers
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h3 className="font-bold mb-4">Legal</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/privacy-policy"
                  className="text-white/70 hover:text-white transition"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms-conditions"
                  className="text-white/70 hover:text-white transition"
                >
                  Terms & Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Updates Links */}
          <div>
            <h3 className="font-bold mb-4">Updates</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://twitter.com/thecosmos"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/70 hover:text-white transition"
                >
                  Twitter
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/cosmos"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/70 hover:text-white transition"
                >
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/10">
          <div className="flex items-center gap-4 mb-4 md:mb-0">
            <Link href="/" className="text-white/70 hover:text-white transition">
              Home
            </Link>
            <Link
              href="/manifesto"
              className="text-white/70 hover:text-white transition"
            >
              Manifesto
            </Link>
            <Link
              href="/careers"
              className="text-white/70 hover:text-white transition"
            >
              Careers
            </Link>
            <a
              href="#"
              className="text-white/70 hover:text-white transition"
            >
              Get app
            </a>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="https://twitter.com/thecosmos"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/70 hover:text-white transition"
            >
              Twitter
            </a>
            <span className="text-white/30">/</span>
            <a
              href="https://www.instagram.com/cosmos"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/70 hover:text-white transition"
            >
              Instagram
            </a>
          </div>
        </div>

        <div className="text-center mt-8">
          <img
            src="https://ext.same-assets.com/3746326191/336810237.svg"
            alt="Cosmos Icon"
            className="inline-block h-6 opacity-50"
          />
        </div>
      </div>
    </footer>
  );
}
