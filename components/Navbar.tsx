import { SidebarTrigger } from "@/components/ui/sidebar";
import ModeToggle from "@/components/ThemeToggle";

export default function Navbar() {
  return (
    <header className="sticky top-0 flex w-full z-60 lg:border-b bg-background">
      <div className="flex flex-col items-center justify-between grow lg:flex-row lg:px-6">
        {/* left hand ui */}
        <div className="flex items-center justify-between w-full gap-2 px-3 py-3 border-b sm:gap-4 lg:justify-normal lg:border-b-0 lg:px-0 lg:py-4">
          <SidebarTrigger
            variant={"outline"}
            className="h-12
              w-12
              rounded-xl
              border"
          />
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
