import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import Button from './Button'
import TranslationSwitcher from './TranslationSwitcher'

function Navbar() {
  return (
    <div className='w-full bg-white z-50'>
      <div className='max-w-[1700px] mx-auto px-6 lg:px-8 h-20 flex items-center justify-between'>
        {/* Logo */}
        <Link href='/' className='flex items-center gap-3'>
          <Image src='/image/assama_logo.png' alt='Assama Logo' width={50} height={50} className='object-contain' />
          <span className='text-2xl font-bold text-[#1e3a8a]'>Assama</span>
        </Link>
        
        {/* Navigation Links */}
        <nav className='hidden md:flex items-center gap-8'>
          <Link href='/' className='text-[#1e3a8a] text-base font-medium hover:text-[#1e40af] transition-colors'>
            Home
          </Link>
          <Link href='/services' className='text-[#1e3a8a] text-base font-medium hover:text-[#1e40af] transition-colors'>
            Services
          </Link>
          <Link href='/about' className='text-[#1e3a8a] text-base font-medium hover:text-[#1e40af] transition-colors'>
            About
          </Link>
          <Link href='/contact' className='text-[#1e3a8a] text-base font-medium hover:text-[#1e40af] transition-colors'>
            Contact
          </Link>
        </nav>
        
        {/* Right Side - Translation Switcher and CTA Button */}
        <div className='flex items-center gap-4'>
          <TranslationSwitcher />
          <Button text="Book Consultation" href="/contact" circleBgColor="#000" arrowColor="white" />
        </div>
      </div>
    </div>
  )
}

export default Navbar