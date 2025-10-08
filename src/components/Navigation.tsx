import { motion } from "framer-motion";

interface NavigationProps {
  activeSection: string;
  onNavigate: (section: string) => void;
}

const navItems = [
  { id: "home", label: "HOME" },
  { id: "about", label: "ABOUT THE CLUB" },
  { id: "events", label: "PREVIOUS EVENTS" },
  { id: "horcrux", label: "HORCRUX" },
];

export const Navigation = ({ activeSection, onNavigate }: NavigationProps) => {
  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-8 right-8 z-50 flex gap-3"
    >
      {navItems.map((item) => (
        <button
          key={item.id}
          onClick={() => onNavigate(item.id)}
          className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
            activeSection === item.id
              ? "bg-secondary/80 text-foreground backdrop-blur-sm"
              : "text-muted-foreground hover:text-foreground hover:bg-secondary/40 backdrop-blur-sm"
          }`}
        >
          {item.label}
        </button>
      ))}
    </motion.nav>
  );
};
