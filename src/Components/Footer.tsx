
import { Link } from "react-router";

import {
  FiInstagram,
  FiFacebook,
  FiTwitter,
  FiArrowUpRight,
  FiArrowRight,
} from "react-icons/fi";

 
const Footer = () => {
  return (
    <footer className="bg-[#111111] text-white">

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-5 lg:px-8 pt-16 pb-2">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-10">

          {/* Brand Section */}
          <div className="lg:col-span-1">

            <Link
              to="/"
              className="text-3xl font-bold tracking-[0.25em]"
            >
              AUREVÉ
            </Link>

            <p className="mt-6 max-w-xs text-sm leading-7 text-gray-400">
              Discover timeless elegance with AUREVÉ.
              Explore carefully selected fashion pieces
              designed to bring confidence, comfort and
              effortless style to your everyday life.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-5 mt-7">

              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="text-gray-400 hover:text-white transition"
              >
                <FiInstagram size={19} />
              </a>

              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="text-gray-400 hover:text-white transition"
              >
                <FiFacebook size={19} />
              </a>

              <a
                href="https://www.twitter.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Twitter"
                className="text-gray-400 hover:text-white transition"
              >
                <FiTwitter size={19} />
              </a>

            </div>
          </div>

          {/* Explore */}
          <div>
            <h3 className="text-sm font-semibold tracking-[0.15em] uppercase mb-6">
              Explore
            </h3>

            <ul className="space-y-4 text-sm text-gray-400">

              <li>
                <Link
                  to="/"
                  className="hover:text-white transition"
                >
                  Home
                </Link>
              </li>

              <li>
                <Link
                  to="/"
                  className="hover:text-white transition"
                >
                  Our Collection
                </Link>
              </li>

              <li>
                <Link
                  to="/Wishlist"
                  className="hover:text-white transition"
                >
                  Wishlist
                </Link>
              </li>

              <li>
                <Link
                  to="/cart"
                  className="hover:text-white transition"
                >
                  Shopping Bag
                </Link>
              </li>

            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h3 className="text-sm font-semibold tracking-[0.15em] uppercase mb-6">
              Customer Care
            </h3>

            <ul className="space-y-4 text-sm text-gray-400">

              <li>
                <Link
                  to="/checkout"
                  className="hover:text-white transition"
                >
                  Checkout
                </Link>
              </li>

              <li>
                <span className="cursor-default">
                  Shipping Information
                </span>
              </li>

              <li>
                <span className="cursor-default">
                  Return & Exchange
                </span>
              </li>

              <li>
                <span className="cursor-default">
                  Privacy Policy
                </span>
              </li>

            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold tracking-[0.15em] uppercase mb-6">
              Get In Touch
            </h3>

            <p className="text-sm leading-7 text-gray-400">
              Have questions about your style or order?
              We are here to help you.
            </p>

            <a
              href="mailto:hello@aureve.com"
              className="inline-flex items-center gap-2 mt-5 text-sm text-white border-b border-gray-500 pb-2 hover:border-white transition"
            >
              Contact Us
              <FiArrowUpRight size={16} />
            </a>

            {/* Back to Top */}
            <button
              onClick={() =>
                window.scrollTo({
                  top: 0,
                  behavior: "smooth",
                })
              }
              className="flex items-center gap-2 mt-8 text-xs tracking-widest uppercase text-gray-400
               hover:text-white transition"
            >
              Back to Top
              <FiArrowRight size={15} />
            </button>
          </div>

        </div>

        {/* Brand Message */}
      <div className="mt-14 pt-8 border-t border-white/10">

  <p className="text-center text-[25px] font-bold tracking-[0.35em] text-white/90">
    AUREVÉ
  </p>

  <p className="mt-5 text-center text-[10px] sm:text-xs tracking-[0.2em] uppercase text-gray-500">
    © 2027 AUREVÉ — Crafted for the Art of Living.
  </p>

</div>

      </div>

      {/* Bottom Footer */}
  

    </footer>
  );
};

export default Footer;


