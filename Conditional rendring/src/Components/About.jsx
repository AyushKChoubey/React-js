import { motion } from "motion/react";

const themes = [
  {
    icon: "🎨",
    title: "Creative Design",
    desc: "Push boundaries of visual design and user experience.",
  },
  {
    icon: "💡",
    title: "Innovation First",
    desc: "Groundbreaking ideas that solve real problems.",
  },
  {
    icon: "🤝",
    title: "Collaboration",
    desc: "Connect with designers, developers, and innovators.",
  },
  {
    icon: "🚀",
    title: "Impact",
    desc: "Create solutions that matter and change lives.",
  },
];

// Stagger animation variants from skill patterns
const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 100, damping: 15 },
  },
};

export default function About() {
  return (
    <section className="about section" id="about">
      <div className="container">
        {/* Section Header */}
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="section-title">About the Hackathon</h2>
          <p className="section-desc">
            A 48-hour journey where creativity meets technology. Design
            innovative solutions and bring your wildest ideas to life.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <motion.div
          className="about-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {themes.map((theme) => (
            <motion.div
              key={theme.title}
              className="card about-card"
              variants={cardVariants}
              whileHover={{
                y: -8,
                transition: { type: "spring", stiffness: 300 },
              }}
            >
              <motion.div
                className="about-icon"
                whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
                transition={{ duration: 0.4 }}
              >
                {theme.icon}
              </motion.div>
              <h3>{theme.title}</h3>
              <p>{theme.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
