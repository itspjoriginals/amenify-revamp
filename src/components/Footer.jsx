// import React from "react";
// import { MapPin, Phone, Mail } from "lucide-react";
// function Footer() {
//   return (
//     <footer className="py-10 border-t border-neutral-200 bg-white">
//       <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//         <div className="grid md:grid-cols-3 gap-8 items-start">
//           <div>
//             <div className="flex items-center gap-3">
//               <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-black text-white font-bold">A</span>
//               <span className="font-semibold">Amenify India</span>
//             </div>
//             <p className="mt-3 text-sm text-neutral-600 max-w-sm">
//               Premium interior design, turnkey execution, and maintenance services — powered by technology, delivered with craftsmanship.
//             </p>
//           </div>

//           <div>
//             <h3 className="font-semibold">Quick Links</h3>
//             <ul className="mt-3 space-y-2 text-sm text-neutral-700">
//               <li><a href="#services" className="hover:underline">Services</a></li>
//               <li><a href="#work" className="hover:underline">Work</a></li>
//               <li><a href="#tech" className="hover:underline">Tech</a></li>
//               <li><a href="#contact" className="hover:underline">Contact</a></li>
//             </ul>
//           </div>

//           <div>
//             <h3 className="font-semibold">Contact</h3>
//             <ul className="mt-3 space-y-2 text-sm text-neutral-700">
//               <li className="flex items-center gap-2"><MapPin className="h-4 w-4" /> Gurugram, Haryana (Delhi‑NCR)</li>
//               <li className="flex items-center gap-2"><Phone className="h-4 w-4" /> +91‑XXXXXXXXXX</li>
//               <li className="flex items-center gap-2"><Mail className="h-4 w-4" /> hello@amenify.in</li>
//             </ul>
//           </div>
//         </div>

//         <div className="mt-8 flex items-center justify-between text-xs text-neutral-500">
//           <p>© {new Date().getFullYear()} Amenify India. All rights reserved.</p>
//           <p>Privacy • Terms</p>
//         </div>
//       </div>
//     </footer>
//   );


// }

// export default Footer;





import React from "react";
import { MapPin, Phone, Mail, Facebook, Instagram, Twitter, Linkedin } from "lucide-react";

function Footer() {
  return (
    <footer className="py-12 border-t border-neutral-200 bg-white text-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Top Grid */}
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-10">
          
          {/* Company Info */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-black text-white font-bold">A</span>
              <span className="font-semibold text-lg">Amenify India</span>
            </div>
            <p className="text-neutral-600 leading-relaxed">
              Amenify has raised <strong>$20M</strong> to date and provides premium interior furnishing, lifestyle and 
              maintenance services to residential and commercial clients. With over 
              <strong> 60,000+ five star reviews</strong> and <strong>100,000+ clients served</strong>, Amenify India 
              brings the same quality assurance to India as offered by the Amenify Corporation, USA.
            </p>
            <p className="text-neutral-600 leading-relaxed">
              Amenify offers expert home and commercial interior design services in Delhi NCR and other major Indian cities. 
              From <strong>2BHK homes</strong> to <strong>luxury apartments</strong> and <strong>office spaces</strong>, 
              we blend style, functionality, and cutting-edge 3D-AR/VR tech to turn your vision into reality.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-3">Contact</h3>
            <ul className="space-y-2 text-neutral-700">
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-1" />
                Emaar Digital Greens, Sector 61, Gurugram Haryana - 122001
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4" /> +91 98731 23716
              </li>
              <li className="flex items-center gap-2 break-all">
                <Mail className="h-4 w-4" /> india@amenify.com
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-3">Quick Links</h3>
            <ul className="space-y-2 text-neutral-700">
              <li><a href="https://www.amenify.in/blog" className="hover:underline">Blog</a></li>
              <li><a href="https://www.amenify.in/about" className="hover:underline">About</a></li>
              <li><a href="https://www.amenify.in/contact" className="hover:underline">Contact Us</a></li>
              <li><a href="https://www.amenify.app/" className="hover:underline">Login / Sign-up</a></li>
              <li><a href="https://www.amenify.in/amenify-india-privacy-policy" className="hover:underline">Privacy Policy</a></li>
              <li><a href="https://www.amenify.in/amenify-india-refund-policy" className="hover:underline">Refund Policy</a></li>
              <li><a href="https://www.amenify.in/amenify-india-terms-and-conditions" className="hover:underline">Terms & Conditions</a></li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="font-semibold mb-3">Follow Us</h3>
            <div className="flex gap-3 text-neutral-600">
              <a href="https://www.facebook.com/amenifyindia/" target="_blank" rel="noreferrer" className="hover:text-blue-600">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="http://instagram.com/amenifyindia" target="_blank" rel="noreferrer" className="hover:text-pink-500">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="http://twitter.com/AmenifyIndia" target="_blank" rel="noreferrer" className="hover:text-sky-500">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="https://www.linkedin.com/showcase/amenify-india/" target="_blank" rel="noreferrer" className="hover:text-blue-700">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-neutral-200 flex flex-col md:flex-row justify-between items-center text-neutral-500 text-xs gap-3">
          <p>© {new Date().getFullYear()} Amenify India. All rights reserved.</p>
          <p>Designed with ❤️ for premium spaces</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
