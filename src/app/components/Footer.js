import Link from "next/link";
import ProjectLogo from "../../../public/setapp.svg";
import Image from "next/image";
import Divider from "./Divider";

export default function Footer() {
  return (
    <footer className="bg-[#2b2f33] text-gray-300 pt-15 pb-10">
      <div className="mx-auto max-w-8xl">
        {/* Top section */}
        <div className="grid gap-6 lg:grid-cols-6">
          {/* Brand + Newsletter */}
          <div className="col-span-2 flex flex-col gap-20">
            <div className="flex items-center gap-3">
              <Image src={ProjectLogo} alt="Setapp Logo" width={20} height={32} />
              <span className="font-semibold">SETAPP</span>
            </div>

            <div className="space-y-6">
              <p className="text-base">Updates from our team, written with love 🧡</p>

              <form
                className="flex rounded-md bg-[#3a3f44] focus-within:ring-2 focus-within:ring-blue-500" >
                <input
                  type="email"
                  id="email"
                  placeholder="Enter your email"
                  required
                  className="
      w-full
      bg-neutral-secondary-medium
      px-3 py-2.5
      text-sm text-heading
      placeholder:text-body
      outline-none
    "
                />

                <button
                  type="submit"
                  className="bg-white px-4 text-gray-900 hover:bg-gray-100"
                >
                  <svg
                    className="h-4 w-4"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M9 18l6-6-6-6" />
                  </svg>
                </button>
              </form>
            </div>
          </div>
          <div className="col-span-1"></div>
          {/* Column 1 */}
          <div className="col-span-1 flex flex-col gap-2.5">
            <Link href="#">Home</Link>
            <Link href="#">How It Works</Link>
            <Link href="#">All Apps</Link>
            <Link href="#">Pricing</Link>
            <Link href="#">Setapp for Teams</Link>
            <Link href="#">Blog</Link>
            <Link href="#">Podcast</Link>
            <Link href="#">Download</Link>
          </div>

          {/* Column 2 */}
          <div className="col-span-1 flex flex-col gap-2.5">
            <Link href="#">About</Link>
            <Link href="#">Support</Link>
            <Link href="#">Education Discount</Link>
            <Link href="#">Family Plan</Link>
            <Link href="#">For Developers</Link>
            <Link href="#">Gift Cards</Link>
            <Link href="#">Redeem Card or Code</Link>
            <Link href="#">Setapp Reviews</Link>
            <Link href="#">Affiliate Program</Link>
            <Link href="#">Mac Developer Survey 2023</Link>
          </div>

          {/* Column 3 */}
          <div className="col-span-1 flex flex-col gap-2.5">
            <Link href="#">Getting started with Setapp</Link>
            <Link href="#">Remote access to other Mac</Link>
            <Link href="#">Fix macOS Ventura problems</Link>
            <Link href="#">Best productivity apps</Link>
            <Link href="#">Best YouTube downloaders</Link>
            <Link href="#">Uninstall apps</Link>
          </div>
        </div>

        {/* Middle section */}
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="inline-flex items-center overflow-hidden rounded bg-[#3a3f44] text-[10px] font-semibold uppercase tracking-wider text-gray-200">
              <span className="bg-white/10 px-3 py-1.5">DMCA</span>
              <span className="px-3 py-1.5">Protected</span>
            </div>
          </div>

          <div className="flex w-full items-center justify-between gap-6 md:w-auto md:justify-end">
            <button
              type="button"
              className="inline-flex items-center gap-2 text-sm text-gray-300 hover:text-white"
              aria-label="Language"
            >
              <svg
                width="18"
                height="12"
                viewBox="0 0 190 100"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                aria-label="United States flag"
              >
                <defs>
                  <clipPath id="usFlagClipFooter">
                    <rect x="0" y="0" width="190" height="100" rx="10" />
                  </clipPath>
                </defs>
                <g clipPath="url(#usFlagClipFooter)">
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
                    <g id="starRowFooter">
                      <circle cx="6" cy="6" r="2.1" />
                      <circle cx="18" cy="6" r="2.1" />
                      <circle cx="30" cy="6" r="2.1" />
                      <circle cx="42" cy="6" r="2.1" />
                      <circle cx="54" cy="6" r="2.1" />
                      <circle cx="66" cy="6" r="2.1" />
                    </g>
                    <use href="#starRowFooter" y="10" />
                    <use href="#starRowFooter" y="20" />
                    <use href="#starRowFooter" y="30" />
                    <use href="#starRowFooter" y="40" />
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

              <span>English</span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M6 9L12 15L18 9"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Divider */}
        <Divider mt="mt-10" mb="mb-7.5" bg="bg-[#E5E5E5]" />

        {/* Bottom section */}
        <div className="flex flex-col gap-2.5">
          <div className="flex items-center justify-between">
            <div className="text-xs text-gray-200">
              <p>
                © 2023 Setapp Limited, 9 Tallow Street, Youghal, Co. Cork, P36YE14,
                Ireland. Reg. 584165. VAT ID: IE3425001BH
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Link
                href="#"
                aria-label="Facebook"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-gray-600 text-gray-200 hover:bg-white/10 hover:scale-115 transition-transform duration-300 border border-transparent hover:border-gray-400"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.2-1.5 1.5-1.5H16.7V5.1c-.3 0-1.4-.1-2.7-.1-2.7 0-4.5 1.6-4.5 4.6V11H7v3h2.5v8h4z" />
                </svg>
              </Link>
              <Link
                href="#"
                aria-label="Twitter"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-gray-600 text-gray-200 hover:bg-white/10 hover:scale-115 transition-transform duration-300 border border-transparent hover:border-gray-400"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M18.9 2H22l-6.8 7.8L23 22h-6.6l-5.2-6.8L5.2 22H2l7.4-8.5L1.9 2H8.6l4.7 6.1L18.9 2zm-1.2 18h1.8L7.6 3.9H5.7L17.7 20z" />
                </svg>
              </Link>
              <Link
                href="#"
                aria-label="Instagram"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-gray-600 text-gray-200 hover:bg-white/10 hover:scale-115 transition-transform duration-300 border border-transparent hover:border-gray-400"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5z"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <path
                    d="M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <path
                    d="M17.5 6.5h.01"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </Link>
              <Link
                href="#"
                aria-label="YouTube"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-gray-600 text-gray-200 hover:bg-white/10 hover:scale-115 transition-transform duration-300 border border-transparent hover:border-gray-400"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M21.6 7.2a3 3 0 0 0-2.1-2.1C17.7 4.7 12 4.7 12 4.7s-5.7 0-7.5.4A3 3 0 0 0 2.4 7.2 31.7 31.7 0 0 0 2 12a31.7 31.7 0 0 0 .4 4.8 3 3 0 0 0 2.1 2.1c1.8.4 7.5.4 7.5.4s5.7 0 7.5-.4a3 3 0 0 0 2.1-2.1A31.7 31.7 0 0 0 22 12a31.7 31.7 0 0 0-.4-4.8zM10 15.5v-7l6 3.5-6 3.5z" />
                </svg>
              </Link>
            </div>
          </div>
          <div className="flex gap-3 text-xs text-[#969799]">
            <Link href="#">Terms of Use</Link>
            <Link href="#">Privacy Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
