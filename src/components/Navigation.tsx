import { motion } from "framer-motion";
import { Link, useLocation } from "react-router-dom";

interface NavigationProps {
  activeSection: string;
  onNavigate: (section: string) => void;
}

const navItems = [
  { id: "home", label: "HOME", path: "/" },
  { id: "about", label: "ABOUT THE CLUB", path: "/#about" },
  { id: "events", label: "PREVIOUS EVENTS", path: "/#events" },
  { id: "horcrux", label: "HORCRUX", path: "/horcrux" },
  { id: "team", label: "MEET THE TEAM", path: "/team" },
];

export const Navigation = ({ activeSection, onNavigate }: NavigationProps) => {
  const location = useLocation();
  
  const handleClick = (item: typeof navItems[0]) => {
    if (item.path.startsWith("/#") && location.pathname === "/") {
      // Smooth scroll on same page
      const sectionId = item.path.substring(2);
      const element = document.getElementById(sectionId);
      if (element) {
        const offset = 100;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;
        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      }
    }
  };

  const isActive = (item: typeof navItems[0]) => {
    if (item.path === "/") {
      return location.pathname === "/" && activeSection === "home";
    }
    if (item.path.startsWith("/#")) {
      return location.pathname === "/" && activeSection === item.id;
    }
    return location.pathname === item.path;
  };

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-8 right-8 z-50 flex gap-3"
    >
      {navItems.map((item) => (
        <Link
          key={item.id}
          to={item.path}
          onClick={() => handleClick(item)}
          className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
            isActive(item)
              ? "bg-secondary/80 text-foreground backdrop-blur-sm"
              : "text-muted-foreground hover:text-foreground hover:bg-secondary/40 backdrop-blur-sm"
          }`}
        >
          {item.label}
        </Link>
      ))}
    </motion.nav>
  );
};
