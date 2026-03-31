import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import ipsLogo from "@/assets/ips-logo.jpg";

const navItems = [
  { label: "Home", href: "/#hero" },
  { label: "What We Do", href: "/what-we-do", isRoute: true },
  { label: "Services", href: "/#services" },
  { label: "Projects", href: "/#projects" },
  { label: "IPS Flex", href: "/#flex" },
  { label: "VersaNode", href: "/#versanode" },
  { label: "Contact", href: "/#contact" },
];

const industries = [
  { label: "Oil & Energy", href: "/industries/oil-energy" },
  { label: "Mining & Minerals", href: "/industries/mining-minerals" },
  { label: "Semiconductor", href: "/industries/semiconductor" },
  { label: "Life Sciences", href: "/industries/life-sciences" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [industriesOpen, setIndustriesOpen] = useState(false);
  const [mobileIndustriesOpen, setMobileIndustriesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIndustriesOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
    setMobileIndustriesOpen(false);
  }, [location.pathname]);

  const handleNavClick = (href: string) => {
    if (href.startsWith("/#")) {
      if (location.pathname !== "/") {
        // Navigate to home first, hash will scroll
        window.location.href = href;
      } else {
        const el = document.querySelector(href.replace("/", ""));
        el?.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "glass shadow-card" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between py-4 px-6">
        <Link to="/" className="flex items-center gap-3">
          <img src={ipsLogo} alt="Infinite Process Solutions" className="h-10 w-auto" />
          <div>
            <span className="font-display font-semibold text-foreground text-lg tracking-tight">
              Infinite Process
            </span>
            <span className="block text-xs text-muted-foreground -mt-0.5">Solutions</span>
          </div>
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.slice(0, 3).map((item) =>
            (item as any).isRoute ? (
              <Link
                key={item.label}
                to={item.href}
                className="text-sm text-muted-foreground hover:text-primary transition-colors font-medium"
              >
                {item.label}
              </Link>
            ) : (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className="text-sm text-muted-foreground hover:text-primary transition-colors font-medium"
              >
                {item.label}
              </a>
            )
          )}

          {/* Industries Dropdown */}
          <div ref={dropdownRef} className="relative">
            <button
              onClick={() => setIndustriesOpen(!industriesOpen)}
              className="text-sm text-muted-foreground hover:text-primary transition-colors font-medium flex items-center gap-1"
            >
              Industries
              <ChevronDown
                size={14}
                className={`transition-transform duration-200 ${industriesOpen ? "rotate-180" : ""}`}
              />
            </button>
            <AnimatePresence>
              {industriesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.96 }}
                  transition={{ duration: 0.15 }}
                  className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-52 glass rounded-xl shadow-elevated overflow-hidden"
                >
                  {industries.map((ind) => (
                    <Link
                      key={ind.label}
                      to={ind.href}
                      onClick={() => setIndustriesOpen(false)}
                      className="block px-4 py-3 text-sm text-muted-foreground hover:text-primary hover:bg-primary/5 transition-colors font-medium"
                    >
                      {ind.label}
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {navItems.slice(3).map((item) =>
            (item as any).isRoute ? (
              <Link
                key={item.label}
                to={item.href}
                className="text-sm text-muted-foreground hover:text-primary transition-colors font-medium"
              >
                {item.label}
              </Link>
            ) : (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className="text-sm text-muted-foreground hover:text-primary transition-colors font-medium"
              >
                {item.label}
              </a>
            )
          )}
          <a
            href="/#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("/#contact");
            }}
            className="px-5 py-2 rounded-lg bg-gradient-primary text-primary-foreground font-display font-semibold text-sm hover:shadow-glow transition-shadow"
          >
            Get in Touch
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-foreground"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass border-t border-border"
          >
            <div className="flex flex-col gap-4 p-6">
              {navItems.slice(0, 3).map((item) =>
                (item as any).isRoute ? (
                  <Link
                    key={item.label}
                    to={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="text-foreground font-medium"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      setMobileOpen(false);
                      handleNavClick(item.href);
                    }}
                    className="text-foreground font-medium"
                  >
                    {item.label}
                  </a>
                )
              )}

              {/* Mobile Industries */}
              <button
                onClick={() => setMobileIndustriesOpen(!mobileIndustriesOpen)}
                className="text-foreground font-medium flex items-center gap-2 text-left"
              >
                Industries
                <ChevronDown
                  size={16}
                  className={`transition-transform duration-200 ${mobileIndustriesOpen ? "rotate-180" : ""}`}
                />
              </button>
              <AnimatePresence>
                {mobileIndustriesOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="flex flex-col gap-3 pl-4 border-l-2 border-primary/30"
                  >
                    {industries.map((ind) => (
                      <Link
                        key={ind.label}
                        to={ind.href}
                        onClick={() => setMobileOpen(false)}
                        className="text-muted-foreground hover:text-primary transition-colors font-medium text-sm"
                      >
                        {ind.label}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>

              {navItems.slice(3).map((item) =>
                (item as any).isRoute ? (
                  <Link
                    key={item.label}
                    to={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="text-foreground font-medium"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      setMobileOpen(false);
                      handleNavClick(item.href);
                    }}
                    className="text-foreground font-medium"
                  >
                    {item.label}
                  </a>
                )
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
