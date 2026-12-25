import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { nav } from "../data/site";

const Header = () => {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);
  const buttonRef = useRef(null);

  const toggle = () => {
    if (open) {
      buttonRef.current?.blur();
      setOpen(false);
    } else {
      setOpen(true);
    }
  };
  const closeMenu = () => setOpen(false);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        open &&
        menuRef.current &&
        !menuRef.current.contains(e.target) &&
        buttonRef.current &&
        !buttonRef.current.contains(e.target)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, [open]);

  return (
    <header>
      <div className="relative mx-auto flex max-w-[1160px] items-center justify-between gap-6 px-6 py-[26px]">
        <a href="#top" onClick={closeMenu} className="font-handwriting text-[38px] leading-none no-underline">
          Tayrine Soares
        </a>

        <button
          ref={buttonRef}
          type="button"
          onClick={toggle}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="site-nav"
          className="text-ink min-[821px]:hidden"
        >
          {open ? <X size={24} strokeWidth={2} /> : <Menu size={24} strokeWidth={2} />}
        </button>

        <nav
          ref={menuRef}
          id="site-nav"
          className={`${open ? "flex" : "hidden"} bg-paper border-grid absolute inset-x-0 top-full z-10 flex-col gap-2 border-t px-6 py-4 min-[821px]:static min-[821px]:z-auto min-[821px]:flex min-[821px]:flex-row min-[821px]:gap-[30px] min-[821px]:border-0 min-[821px]:bg-transparent min-[821px]:p-0`}
        >
          {nav.map((item) => (
            <a key={item.href} href={item.href} onClick={closeMenu} className="py-2.5">
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;
