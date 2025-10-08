import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

interface VelocityScrollProps {
  text: string;
  direction?: "left" | "right";
  className?: string;
}

export const VelocityScroll = ({ text, direction = "left", className = "" }: VelocityScrollProps) => {
  const baseVelocity = direction === "left" ? -3 : 3;
  const [velocityFactor, setVelocityFactor] = useState(1);
  const { scrollY } = useScroll();
  
  const scrollVelocity = useSpring(
    useTransform(scrollY, (latest) => {
      const previous = scrollY.getPrevious() || 0;
      const diff = latest - previous;
      return diff;
    }),
    { damping: 50, stiffness: 400 }
  );

  const x = useTransform(scrollVelocity, [0, 1000], [0, 100]);
  
  const repeatedText = Array(20).fill(text).join(" ");

  useEffect(() => {
    const updateVelocity = () => {
      const velocity = scrollVelocity.get();
      setVelocityFactor(Math.abs(velocity) / 100);
    };

    const unsubscribe = scrollVelocity.on("change", updateVelocity);
    return () => unsubscribe();
  }, [scrollVelocity]);

  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`}>
      <motion.div
        className="inline-block"
        animate={{
          x: direction === "left" ? ["0%", "-50%"] : ["-50%", "0%"],
        }}
        transition={{
          duration: 30 / (1 + velocityFactor * 0.5),
          repeat: Infinity,
          ease: "linear",
        }}
      >
        <span className="inline-block px-2">{repeatedText}</span>
        <span className="inline-block px-2">{repeatedText}</span>
      </motion.div>
    </div>
  );
};
