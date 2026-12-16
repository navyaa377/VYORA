import { motion } from "motion/react";
export default function Reveal({ children, className = "" }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.5 }}>
      {children}
    </motion.div>
  );
}
