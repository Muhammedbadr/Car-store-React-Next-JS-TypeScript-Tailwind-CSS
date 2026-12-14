import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import CustomButton from './CustomButton'

const Navbar = () => {
  return (
      <header className='w-full absolute z-10'>
        <nav className='max-w-360 mx-auto flex justify-between items-center sm:px-16 px-6 py-4'>
          
          <Link rel="icon" href="/favicon.ico">
            <Image src="/logo.svg" alt="car logo " width={118} height={18} className='object-contain' 
            />
          </Link>
          
          <CustomButton 
            title="Sign In"
            btnType="button"
            containerStyles="text-primary-blue rounded-full bg-white min-w-[130px]"
          />
          
        </nav>
      </header>

    )
}

export default Navbar