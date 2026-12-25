import { useState } from "react";
import { Menu, X } from "lucide-react";
import { nav } from "../data/site";

const Header = () => {
  const [open, setOpen] = useState(false);
  const closeMenu = () => setOpen(false);

  return (
    <header className="bg-paper/95 border-grid sticky top-0 z-50 border-b">
      <div className="relative mx-auto flex max-w-[1160px] items-center justify-between gap-6 px-6 py-[26px]">
        <a href="#top" onClick={closeMenu} className="font-handwriting text-[38px] leading-none no-underline">
          Tayrine Soares
        </a>

        <button
          type="button"
          onClick={() => setOpen((isOpen) => !isOpen)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="site-nav"
          className="text-ink relative z-20 min-[821px]:hidden"
        >
          {open ? <X size={24} strokeWidth={2} /> : <Menu size={24} strokeWidth={2} />}
        </button>

        <nav
          id="site-nav"
          className={`${open ? "flex" : "hidden"} bg-paper/95 border-grid absolute inset-x-0 top-full z-20 flex-col items-end gap-2 border-t px-6 py-4 min-[821px]:static min-[821px]:z-auto min-[821px]:flex min-[821px]:flex-row min-[821px]:items-center min-[821px]:gap-[30px] min-[821px]:border-0 min-[821px]:bg-transparent min-[821px]:p-0`}
        >
          {nav.map((item) => (
            <a key={item.href} href={item.href} onClick={closeMenu} className="py-2.5">
              {item.label}
            </a>
          ))}
        </nav>
      </div>

      {/* Tapping anywhere outside the open mobile menu closes it. */}
      {open && (
        <div
          aria-hidden="true"
          onClick={closeMenu}
          className="fixed inset-0 z-10 min-[821px]:hidden"
        />
      )}
    </header>
  );
};

export default Header;
