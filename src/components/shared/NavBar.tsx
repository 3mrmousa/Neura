import { faBars } from "@fortawesome/free-solid-svg-icons";
import { faXing } from "@fortawesome/free-brands-svg-icons";
import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link, useNavigate } from "react-router-dom";

function NavBar() {
  const [menuOpen, setMenuOpen] = useState<boolean>(false);

  const navigat = useNavigate();

  const navigateTo = (sectionId: string) => {
    navigat("/");
    setTimeout(() => {
      const section = document.getElementById(sectionId);
      section?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  return (
    <>
      <div className="Nav fixed top-6 left-0 w-full z-50 px-6">
        <nav
          className="
    max-w-7xl mx-auto
    flex items-center justify-between
    px-8 py-4
    rounded-2xl
    
    bg-linear-to-r
    from-slate-800/80
    via-slate-900/40
    to-slate-800/80
    
    backdrop-blur-lg
    border border-white/10
    
    my-shadow
  "
        >
          <h1 className="text-2xl font-bold tracking-wide cursor-pointer">
            <Link to="/">Neura</Link>
          </h1>

          {/* Desktop menu */}
          <ul className="gap-8 muted-text hidden md:flex">
            <li
              onClick={(e) =>
                navigateTo((e.currentTarget as HTMLElement).dataset.section!)
              }
              data-section="features"
              className="hover:text-cyan-400 transition cursor-pointer"
            >
              Features
            </li>
            <li
              onClick={(e) =>
                navigateTo((e.currentTarget as HTMLElement).dataset.section!)
              }
              data-section="pricing"
              className="hover:text-cyan-400 transition cursor-pointer"
            >
              Pricing
            </li>
            <li className="hover:text-cyan-400 transition cursor-pointer">
              <Link to="/blog">Blog</Link>
            </li>
          </ul>

          <button className="btn-primary hidden md:block">Get Started</button>

          <div className="block md:hidden">
            <FontAwesomeIcon
              icon={faBars}
              className="text-white text-2xl cursor-pointer"
              onClick={() => setMenuOpen(true)}
            />
          </div>
        </nav>

        {/* Mobile menu overlay */}
        {menuOpen && (
          <div className="fixed inset-0 z-100 bg-black/30 backdrop-blur-md flex justify-center items-center">
            <ul className="flex flex-col gap-8 text-white text-2xl text-center">
              <li
                onClick={(e) => {
                  navigateTo((e.currentTarget as HTMLElement).dataset.section!);
                  setMenuOpen(false);
                }}
                data-section="features"
                className="cursor-pointer hover:text-cyan-400"
              >
                Features
              </li>
              <li
                onClick={(e) => {
                  navigateTo((e.currentTarget as HTMLElement).dataset.section!);
                  setMenuOpen(false);
                }}
                data-section="pricing"
                className="cursor-pointer hover:text-cyan-400"
              >
                Pricing
              </li>
              <li
                onClick={() => setMenuOpen(false)}
                className="cursor-pointer hover:text-cyan-400"
              >
                <Link to="/blog">Blog</Link>
              </li>
            </ul>
            <FontAwesomeIcon
              icon={faXing}
              onClick={() => setMenuOpen(false)}
              className="text-white hover:text-white/30 text-4xl cursor-pointer absolute top-10 right-10"
            />
          </div>
        )}
      </div>
    </>
  );
}

export default NavBar;
