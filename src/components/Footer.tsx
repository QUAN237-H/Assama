import React from "react";
import Link from "next/link";
import Image from "next/image";

function Footer() {
  return (
    <footer className="w-full relative bg-[#1e3a8a] text-white pt-32 lg:pt-40">
      <div className="w-full   mx-auto max-w-[1700px] px-4 md:px-6 py-12 lg:py-16">
         {/* Large Background Text with Gradient */}
      <div className="absolute inset-0 -top-60 flex items-center justify-center pointer-events-none" style={{ zIndex: 0 }}>
        <h1 
          className="text-[200px] lg:text-[300px] xl:text-[400px] font-bold leading-none opacity-10 lg:opacity-30 whitespace-nowrap"
          style={{
            background: "linear-gradient(135deg, #1e3a8a 0%, #3b82f6 50%, #1e3a8a 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          Global Services
        </h1>
      </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12 mb-12 relative z-10">
          {/* Logo Section */}
          <div className="lg:col-span-1">
            <Link href='/' className='flex items-center gap-3 mb-4'>
              <Image src='/image/assama_logo.png' alt='Assama Logo' width={50} height={50} className='object-contain' />
              <span className='text-2xl font-bold text-white'>Assama</span>
            </Link>
            <p className="text-white/80 text-sm leading-relaxed mt-4">
              Your trusted partner for global business solutions. We provide comprehensive import-export services, China sourcing, logistics support, and business consulting to help your company scale internationally.
            </p>
          </div>
          {/* China Office */}
          <div>
            <h4 className="font-bold text-[30px] mb-4 text-white">China Office</h4>
            <div className="space-y-2 text-white/80">
              <p>Licheng District, Shandong</p>
              <p>Jinan, China</p>
              <p className="pt-2">
                <a href="tel:+8613361040354" className="hover:text-white transition-colors">
                  +86 133 6104 0354
                </a>
              </p>
            </div>
          </div>

          {/* France Office */}
          <div>
            <h4 className="font-bold text-[30px] mb-4 text-white">France Office</h4>
            <div className="space-y-2 text-white/80">
              <p>Avenue Roger Salengro</p>
              <p>Villeurbanne, France</p>
              <p className="pt-2">
                <a href="tel:+330758970143" className="hover:text-white transition-colors">
                  +33 07 58 97 01 43
                </a>
              </p>
            </div>
          </div>

          {/* Cameroon Office */}
          <div>
            <h4 className="font-bold text-[30px] mb-4 text-white">Cameroon Office</h4>
            <div className="space-y-2 text-white/80">
              <p>General Information</p>
              <p>Douala, Cameroon</p>
              <p className="pt-2">
                <a href="tel:+237679635931" className="hover:text-white transition-colors">
                  +237 6 79 63 59 31
                </a>
              </p>
            </div>
          </div>

          {/* Links & Contact */}
          <div>
            <h4 className="font-bold text-[30px] mb-4 text-white">Legal & Contact</h4>
            <ul className="space-y-3 text-white/80">
              <li>
                <Link href="/terms" className="hover:text-white transition-colors inline-block">
                  Terms and Conditions
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-white transition-colors inline-block">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/cookies" className="hover:text-white transition-colors inline-block">
                  Cookie Preferences
                </Link>
              </li>
              <li className="pt-4">
                <a 
                  href="mailto:contact@assamacompany.com" 
                  className="hover:text-white transition-colors inline-block break-all"
                >
                  contact@assamacompany.com
                </a>
              </li>
              <li className="pt-2">
                <span className="text-white/80">USD ($)</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/60 text-sm text-center md:text-left">
              &copy; {new Date().getFullYear()} Assama Company. All rights reserved.
            </p>
            <div className="flex gap-6 text-white/60 text-sm">
              <Link href="/terms" className="hover:text-white transition-colors">
                Terms
              </Link>
              <Link href="/privacy" className="hover:text-white transition-colors">
                Privacy
              </Link>
              <Link href="/cookies" className="hover:text-white transition-colors">
                Cookies
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
