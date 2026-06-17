import Link from "next/link";
import Image from "next/image";
import tcgIcon from "@/public/icons/tcg.png";
import ModeToggle from "@/components/ThemeToggle";

export default function Navbar() {
  return (
    <header className="sticky top-0 flex w-full bg-white border-gray-200 z-60 dark:border-gray-800 dark:bg-gray-900 lg:border-b">
      <div className="flex flex-col items-center justify-between grow lg:flex-row lg:px-6">
        {/* left hand ui */}
        <div className="flex items-center justify-between w-full gap-2 px-3 py-3 border-b border-gray-200 dark:border-gray-800 sm:gap-4 lg:justify-normal lg:border-b-0 lg:px-0 lg:py-4">
          <div>
            <Link href="/" className="flex items-center gap-2">
              <Image
                className="hidden dark:block"
                src={tcgIcon}
                alt="Logo"
                width={40}
                height={40}
                loading="eager"
              />

              <h1 className="text-2xl font-bold flex items-center">
                TCG Tracker
              </h1>
            </Link>
          </div>
        </div>
        {/* right hand ui */}
        <div
          className={`${"flex"} items-center justify-between w-full gap-4 px-5 py-4 lg:flex shadow-theme-md lg:justify-end lg:px-0 lg:shadow-none`}
        >
          <div className="flex items-center gap-2 2xsm:gap-3">
            <ModeToggle />
          </div>
          {/* <!-- User Area --> */}
          <button>User Area</button>
        </div>
      </div>
    </header>
  );
}
