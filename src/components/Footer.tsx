import { Facebook, Phone, Mail, MapPin, Instagram, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-brand-secondary text-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          {/* Brand Column */}
          <div className="space-y-8">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-brand-primary rounded-lg flex items-center justify-center text-white font-bold text-xl">
                D
              </div>
              <span className="text-2xl font-display font-bold tracking-tight">
                Driveaway <span className="text-brand-primary">Car Rental</span>
              </span>
            </div>
            <p className="text-white/60 leading-relaxed">
              Premium car rental services in Bogo City, Cebu. We provide clean, reliable, and affordable vehicles for all your travel needs.
            </p>
            <div className="flex gap-4">
              <a
                href="https://www.facebook.com/profile.php?id=61570400559695"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/5 hover:bg-brand-primary rounded-full flex items-center justify-center transition-all"
              >
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-white/5 hover:bg-brand-primary rounded-full flex items-center justify-center transition-all">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-white/5 hover:bg-brand-primary rounded-full flex items-center justify-center transition-all">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-display font-bold mb-8">Quick Links</h4>
            <ul className="space-y-4">
              {["Home", "Our Fleet", "Why Us", "Pricing", "Booking"].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase().replace(" ", "-")}`}
                    className="text-white/60 hover:text-brand-primary transition-colors flex items-center gap-2"
                  >
                    <div className="w-1.5 h-1.5 bg-brand-primary rounded-full"></div>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xl font-display font-bold mb-8">Contact Us</h4>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-brand-primary shrink-0">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-white/40 text-xs font-bold uppercase tracking-widest mb-1">Phone</p>
                  <a href="tel:+630000000000" className="font-bold hover:text-brand-primary transition-colors">
                    +63 000 000 0000
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-brand-primary shrink-0">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-white/40 text-xs font-bold uppercase tracking-widest mb-1">Address</p>
                  <p className="font-bold">Bogo City, Cebu</p>
                  <p className="text-white/60 text-sm">Gairan & Maharat Bungtod Areas</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-brand-primary shrink-0">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-white/40 text-xs font-bold uppercase tracking-widest mb-1">Email</p>
                  <a href="mailto:le.advena08@gmail.com" className="font-bold hover:text-brand-primary transition-colors">
                    le.advena08@gmail.com
                  </a>
                </div>
              </li>
            </ul>
          </div>

          {/* Map Column */}
          <div>
            <h4 className="text-xl font-display font-bold mb-8">Our Location</h4>
            <div className="rounded-2xl overflow-hidden h-48 bg-white/5 border border-white/10">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d62635.48514781744!2d123.9741528!3d11.0485675!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x33a846f6f6f6f6f7%3A0x7f0f0f0f0f0f0f0f!2sBogo%20City%2C%20Cebu!5e0!3m2!1sen!2sph!4v1620000000000!5m2!1sen!2sph"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col gap-2">
            <p className="text-white/40 text-sm">
              © {new Date().getFullYear()} Driveaway Car Rental. All rights reserved.
            </p>
            <p className="text-white/30 text-xs font-medium tracking-wider uppercase">
              Made by <span className="text-brand-primary/60 font-bold">Mercurite Solutions</span>
            </p>
          </div>
          <div className="flex gap-8 text-white/40 text-sm">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
