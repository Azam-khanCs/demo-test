"use client"

import React from 'react'
import projectLogo from "../../../public/setapp.svg"
import Image from 'next/image'
import Link from 'next/link'

const Header = () => {
  return (
    <section className='header-section w-full'>
      <div className="max-w-8xl mx-auto py-4">
        <div className="w-full flex items-center justify-between">
          <div className="project-logo flex items-center text-white">
            <Image src={projectLogo} alt="Setapp Logo" width={20} height={32} priority />
            <span className="ml-3 font-medium">SETAPP</span>
          </div>
          <div>
            <ul className='flex items-center gap-7.5 text-sm font-medium'>
              <Link className='hover:text-white/70' href="#">How it works</Link>
              <Link className='hover:text-white/70' href="#">All Apps</Link>
              <Link className='hover:text-white/70' href="#">Pricing</Link>
              <Link className='hover:text-white/70' href="#">For Teams</Link>
              <Link className='hover:text-white/70' href="#">Blog</Link>
              <Link className='hover:text-white/70' href="#">Podcast</Link>
              <li>|</li>
              <li aria-label="United States" title="United States">
                <svg
                  width="24"
                  height="16"
                  viewBox="0 0 190 100"
                  xmlns="http://www.w3.org/2000/svg"
                  role="img"
                  aria-label="United States flag"
                >
                  <defs>
                    <clipPath id="usFlagClipHeader">
                      <rect x="0" y="0" width="190" height="100" rx="6" />
                    </clipPath>
                  </defs>
                  <g clipPath="url(#usFlagClipHeader)">
                    <rect width="190" height="100" fill="#ffffff" />
                    <g fill="#ff4b55">
                      <rect y="0" width="190" height="7.6923" />
                      <rect y="15.3846" width="190" height="7.6923" />
                      <rect y="30.7692" width="190" height="7.6923" />
                      <rect y="46.1538" width="190" height="7.6923" />
                      <rect y="61.5385" width="190" height="7.6923" />
                      <rect y="76.9231" width="190" height="7.6923" />
                      <rect y="92.3077" width="190" height="7.6923" />
                    </g>
                    <rect width="76" height="53.8462" fill="#41479b" />
                    <g fill="#ffffff" transform="translate(6,6)">
                      <g id="starRow">
                        <circle cx="6" cy="6" r="2.1" />
                        <circle cx="18" cy="6" r="2.1" />
                        <circle cx="30" cy="6" r="2.1" />
                        <circle cx="42" cy="6" r="2.1" />
                        <circle cx="54" cy="6" r="2.1" />
                        <circle cx="66" cy="6" r="2.1" />
                      </g>
                      <use href="#starRow" y="10" />
                      <use href="#starRow" y="20" />
                      <use href="#starRow" y="30" />
                      <use href="#starRow" y="40" />
                      <g transform="translate(6,5)">
                        <circle cx="6" cy="6" r="2.1" />
                        <circle cx="18" cy="6" r="2.1" />
                        <circle cx="30" cy="6" r="2.1" />
                        <circle cx="42" cy="6" r="2.1" />
                        <circle cx="54" cy="6" r="2.1" />
                      </g>
                      <g transform="translate(6,15)">
                        <circle cx="6" cy="6" r="2.1" />
                        <circle cx="18" cy="6" r="2.1" />
                        <circle cx="30" cy="6" r="2.1" />
                        <circle cx="42" cy="6" r="2.1" />
                        <circle cx="54" cy="6" r="2.1" />
                      </g>
                      <g transform="translate(6,25)">
                        <circle cx="6" cy="6" r="2.1" />
                        <circle cx="18" cy="6" r="2.1" />
                        <circle cx="30" cy="6" r="2.1" />
                        <circle cx="42" cy="6" r="2.1" />
                        <circle cx="54" cy="6" r="2.1" />
                      </g>
                      <g transform="translate(6,35)">
                        <circle cx="6" cy="6" r="2.1" />
                        <circle cx="18" cy="6" r="2.1" />
                        <circle cx="30" cy="6" r="2.1" />
                        <circle cx="42" cy="6" r="2.1" />
                        <circle cx="54" cy="6" r="2.1" />
                      </g>
                    </g>
                  </g>
                </svg>
              </li>
              <Link className='hover:text-white/70' href="#">Sign In</Link>
              <li className='border border-white rounded-md px-6 py-1 overflow-hidden'>Try free</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Header