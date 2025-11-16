
import {
  FiPlusSquare,
  FiFacebook,
  FiTwitter,
  FiInstagram,
  FiLinkedin,
  FiPhone,
  FiMail,
  FiMapPin
} from 'react-icons/fi';
import { Link } from 'react-router-dom';

export const Footer = () => {
  return (
    // Footer Wrapper: Dark background, light text
    <footer className="bg-gray-900 text-gray-300 dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">

        {/* Top Section: 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Column 1: Logo, Description, Socials */}
          <div className="space-y-6">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <FiPlusSquare className="text-red-500 text-4xl" />
              <div className="flex flex-col leading-tight">
                <strong className="text-2xl font-bold text-white">LifeFlow</strong>
                <span className="text-xs text-gray-400">Blood Donation Network</span>
              </div>
            </div>
            {/* Description */}
            <p className="text-sm leading-relaxed">
              Connecting donors with those in need. Your contribution saves lives and builds healthier communities.
            </p>
            {/* Social Icons */}
            <div className="flex space-x-4">
              <a href="https://www.facebook.com/" className="hover:text-white transition-colors">
                <FiFacebook className="w-6 h-6" />
              </a>
              <a href="https://www.twitter.com" className="hover:text-white transition-colors">
                <FiTwitter className="w-6 h-6" />
              </a>
              <a href="https://www.instagram.com" className="hover:text-white transition-colors">
                <FiInstagram className="w-6 h-6" />
              </a>
              <a href="https://www.linkedin.com" className="hover:text-white transition-colors">
                <FiLinkedin className="w-6 h-6" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="md:mt-2">
            <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/beDonor" className="hover:text-white transition-colors">Become a Donor</Link></li>
              <li><Link to="/findDonor" className="hover:text-white transition-colors">Find Donor</Link></li>
              <li><Link to="/aboutUs" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/campsPage" className="hover:text-white transition-colors">All Camps</Link></li>
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div className="md:mt-2">
            <h3 className="text-lg font-semibold text-white mb-4">Contact</h3>
            <ul className="space-y-4">
              {/* Phone */}
              <li className="flex items-start gap-3">
                <a
                  href="tel:+918275097876"
                  className="text-red-500 hover:text-red-600 transition-colors duration-200"
                  aria-label="Call us"
                >
                  <FiPhone className="w-5 h-5 flex-shrink-0 mt-1" />
                </a>
                <span>+91 827 509 7876</span>
              </li>

              {/* Email */}
              <li className="flex items-start gap-3">
                <a
                  href="mailto:info@lifeflow.org"
                  className="text-red-500 hover:text-red-600 transition-colors duration-200"
                  aria-label="Send email"
                >
                  <FiMail className="w-5 h-5 flex-shrink-0 mt-1" />
                </a>
                <span>info@lifeflow.org</span>
              </li>

              {/* Location */}
              <li className="flex items-start gap-3">
                <a
                  href="https://www.google.com/maps?q=123+Healthcare+Ave,+Medical+District,+City"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-red-500 hover:text-red-600 transition-colors duration-200"
                  aria-label="Open location in Google Maps"
                >
                  <FiMapPin className="w-5 h-5 flex-shrink-0 mt-1" />
                </a>
                <span>123 Healthcare Ave, Medical District, City</span>
              </li>
            </ul>
          </div>


          {/* Column 4: Emergency Helpline */}
          <div className="md:mt-2">
            <h3 className="text-lg font-semibold text-white mb-4">Emergency Helpline</h3>
            <div className="bg-red-900/50 border border-red-700 rounded-lg p-6 text-center">
              <p className="text-red-100 text-sm mb-2">Need immediate assistance?</p>
              <a
                href="tel:+18001234567"
                className="text-3xl font-bold text-white hover:text-red-100 transition-colors"
              >
                +91 827 509 7876
              </a>
              <p className="text-red-200 text-xs mt-2">24/7 emergency support</p>
            </div>
          </div>

        </div>

        {/* Bottom Section: Copyright */}
        <div className="
          border-t border-gray-700 mt-12 pt-8 
          flex flex-col-reverse md:flex-row md:justify-between items-center text-sm
        ">
          <p className="mt-4 md:mt-0">
            © 2025 LifeFlow Blood Donation Network. All rights reserved.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <span className="text-gray-500">|</span>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

