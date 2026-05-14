import { motion } from "motion/react";

const sponsors = {
  platinum: [{ name: "TechCorp" }, { name: "DesignLab" }],
  gold: [{ name: "CloudBase" }, { name: "DevTools" }, { name: "AIStart" }],
  silver: [
    { name: "DataFlow" },
    { name: "CodeHub" },
    { name: "PixelPro" },
    { name: "AppForge" },
  ],
};

export default function Sponsors() {
  return (
    <section className="sponsors section" id="sponsors">
      <div className="container">
        {/* Header */}
        <motion.div
          className="section-header text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <h2 className="section-title">Our Sponsors</h2>
          <p className="section-desc" style={{ textAlign: "center" }}>
            Backed by industry leaders fostering innovation.
          </p>
        </motion.div>

        {/* Platinum Sponsors */}
        <motion.div
          className="sponsor-tier"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <div className="tier-label">✨ Platinum Partners</div>
          <div
            className="sponsor-grid"
            style={{ gridTemplateColumns: "repeat(2, 1fr)" }}
          >
            {sponsors.platinum.map((s, i) => (
              <motion.div
                key={s.name}
                className="sponsor-card"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -5 }}
                style={{ minHeight: 100 }}
              >
                <span className="sponsor-name" style={{ fontSize: "1.25rem" }}>
                  {s.name}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Gold Sponsors */}
        <motion.div
          className="sponsor-tier"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          <div className="tier-label">🥇 Gold Partners</div>
          <div
            className="sponsor-grid"
            style={{ gridTemplateColumns: "repeat(3, 1fr)" }}
          >
            {sponsors.gold.map((s, i) => (
              <motion.div
                key={s.name}
                className="sponsor-card"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -5 }}
              >
                <span className="sponsor-name">{s.name}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Silver Sponsors */}
        <motion.div
          className="sponsor-tier"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <div className="tier-label">Silver Partners</div>
          <div className="sponsor-grid">
            {sponsors.silver.map((s, i) => (
              <motion.div
                key={s.name}
                className="sponsor-card"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                whileHover={{ y: -5 }}
              >
                <span className="sponsor-name">{s.name}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Become a Sponsor CTA */}
        <motion.div
          className="sponsor-cta"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <p>Interested in sponsoring?</p>
          <motion.a
            href="#contact"
            className="btn btn-outline"
            whileHover={{ scale: 1.05, y: -3 }}
            whileTap={{ scale: 0.95 }}
          >
            Become a Sponsor
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
