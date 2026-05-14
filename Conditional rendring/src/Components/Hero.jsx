import { motion, useScroll, useTransform } from "motion/react";

// Floating decorative shapes with parallax
const shapes = [
  { x: "5%", y: "15%", size: 50, color: "var(--clr-mauve)", delay: 0 },
  { x: "80%", y: "10%", size: 70, color: "var(--clr-coral)", delay: 0.5 },
  { x: "85%", y: "55%", size: 40, color: "var(--clr-sage)", delay: 1 },
  { x: "10%", y: "65%", size: 60, color: "var(--clr-sky)", delay: 1.5 },
  { x: "50%", y: "80%", size: 35, color: "var(--clr-rose)", delay: 2 },
];

const stats = [
  { value: "48", label: "Hours" },
  { value: "500+", label: "Hackers" },
  { value: "$50K", label: "Prizes" },
  { value: "50+", label: "Mentors" },
];

// Stagger animation variants
const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15, delayChildren: 0.3 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 100, damping: 15 },
  },
};

export default function Hero() {
  const { scrollY } = useScroll();

  // Parallax effect for shapes
  const y1 = useTransform(scrollY, [0, 500], [0, -50]);
  const y2 = useTransform(scrollY, [0, 500], [0, -80]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0.5]);

  return (
    <section className="hero" id="hero">
      {/* Floating Shapes with Parallax */}
      {shapes.map((shape, i) => (
        <motion.div
          key={i}
          className="hero-shape"
          style={{
            left: shape.x,
            top: shape.y,
            width: shape.size,
            height: shape.size,
            background: shape.color,
            y: i % 2 === 0 ? y1 : y2,
          }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: 0.6,
            scale: 1,
            y: [0, -15, 0],
          }}
          transition={{
            opacity: { delay: shape.delay, duration: 0.5 },
            scale: { delay: shape.delay, duration: 0.5 },
            y: {
              delay: shape.delay + 0.5,
              duration: 4 + i * 0.5,
              repeat: Infinity,
              ease: "easeInOut",
            },
          }}
        />
      ))}

      {/* Background blur blob */}
      <motion.div
        style={{
          position: "absolute",
          width: 300,
          height: 300,
          background: "var(--grad-accent)",
          filter: "blur(80px)",
          opacity: 0.2,
          top: "30%",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 1,
        }}
        animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.25, 0.15] }}
        transition={{ duration: 6, repeat: Infinity }}
      />

      {/* Main Content */}
      <motion.div
        className="hero-content container"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        style={{ opacity }}
      >
        {/* Badge */}
        <motion.div className="hero-badge" variants={itemVariants}>
          ✨ March 15-17, 2026
        </motion.div>

        {/* Title */}
        <motion.h1 className="hero-title" variants={itemVariants}>
          Where <span className="highlight">Design</span>
          <br />
          Meets <span className="highlight">Innovation</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p className="hero-subtitle" variants={itemVariants}>
          Join 500+ creative minds for 48 hours of designing, building, and
          innovating. Transform your ideas into reality.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div className="hero-cta" variants={itemVariants}>
          <motion.a
            href="#register"
            className="btn btn-primary btn-lg"
            whileHover={{ scale: 1.05, y: -3 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            🚀 Register Now
          </motion.a>
          <motion.a
            href="#about"
            className="btn btn-outline btn-lg"
            whileHover={{ scale: 1.05, y: -3 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            Learn More
          </motion.a>
        </motion.div>

        {/* Stats */}
        <motion.div className="hero-stats" variants={itemVariants}>
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="stat"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8 + i * 0.1, type: "spring" }}
              whileHover={{ scale: 1.05 }}
            >
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
