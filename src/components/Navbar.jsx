import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("#home");

  // data for nav links
  const navLinks = [
    { href: "#home", label: "Home" },
    { href: "#about", label: "About" },
    { href: "#projects", label: "Projects" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <>
      <header className="fixed top-0 left-0 z-10 w-full px-4 py-4">
        <nav className="relative container flex items-center justify-between mx-auto">
          {/* logo */}
          <a href="#home" className="flex items-center gap-2 text-slate-100">
            <span className="inline-flex size-9 items-center justify-center rounded-full bg-indigo-600">
              GP
            </span>
            <div className="flex flex-col leading-[1.2]">
              <span>George Lendel Pe</span>
              <span className="text-xs text-slate-400">
                Aspiring Software Engineer
              </span>
            </div>
          </a>

          {/* toggle menu */}
          <button
            className="ham-button order-3 mr-1 ml-4 cursor-pointer md:order-2 md:hidden"
            onClick={() => setIsMenuOpen((isMenuOpen) => !isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>

          {/* desktop nav items */}
          <div className="order-2 hidden items-center gap-10 md:flex">
            {navLinks.map((link, index) => (
              <a
                key={index}
                href={link.href}
                className={`font-medium ${activeLink === link.href ? "text-blue-400" : "text-gray-400 hover:text-blue-400"}`}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* mobile menu items */}
          {isMenuOpen && (
            <ul className="text-clr-text bg-gray-900 absolute top-16 left-0 z-0 mx-auto w-full overflow-hidden rounded-4xl border border-white/15 p-2 shadow-lg md:hidden">
              <div className="absolute inset-0 -z-10 opacity-5"></div>
              {navLinks.map((link, index) => (
                <li key={index}>
                  <a
                    onClick={() => {
                      setActiveLink(link.href);
                      setIsMenuOpen(false);
                    }}
                    className={`block rounded-4xl p-4 font-medium transition hover:bg-blue-400 hover:text-white ${activeLink === link.href ? "text-blue-600" : "text-gray-500 hover:text-blue-600"}`}
                    key={index}
                    href={link.href}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </nav>
      </header>
    </>
  );
}
