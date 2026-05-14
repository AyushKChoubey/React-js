import { motion } from "motion/react";

const prizes = [
  {
    place: "Second Place",
    icon: "🥈",
    amount: "$10,000",
    perks: [
      "Cloud credits worth $5K",
      "Mentorship program",
      "Conference tickets",
    ],
    featured: false,
  },
  {
    place: "First Place",
    icon: "🏆",
    amount: "$25,000",
    perks: [
      "Cloud credits worth $10K",
      "Incubator access",
      "Media coverage",
      "Investor meetings",
    ],
    featured: true,
  },
  {
    place: "Third Place",
    icon: "🥉",
    amount: "$5,000",
    perks: ["Cloud credits worth $2K", "Swag package", "Workshop access"],
    featured: false,
  },
];

const specialPrizes = [
  { icon: "🎨", title: "Best Design", amount: "$2,500" },
  { icon: "💚", title: "Best Impact", amount: "$2,500" },
  { icon: "⚡", title: "Most Innovative", amount: "$2,500" },
  { icon: "🌟", title: "People's Choice", amount: "$2,500" },
];

export default function Prizes() {
  return (
    <section className="prizes section" id="prizes">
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
          <h2 className="section-title">Prizes & Rewards</h2>
          <p className="section-desc" style={{ textAlign: "center" }}>
            Over $50,000 in prizes plus amazing opportunities.
          </p>
        </motion.div>

        {/* Main Prizes Grid */}
        <div className="prizes-grid">
          {prizes.map((prize, i) => (
            <motion.div
              key={prize.place}
              className={`card prize-card ${prize.featured ? "featured" : ""}`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.15, type: "spring", stiffness: 100 }}
              whileHover={{ y: -8 }}
            >
              {prize.featured && <div className="prize-badge">GRAND</div>}

              <motion.div
                className="prize-icon"
                animate={prize.featured ? { y: [0, -8, 0] } : {}}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                {prize.icon}
              </motion.div>

              <div className="prize-place">{prize.place}</div>

              <motion.div
                className="prize-amount"
                initial={{ scale: 0.5 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.1, type: "spring" }}
              >
                {prize.amount}
              </motion.div>

              <ul className="prize-perks">
                {prize.perks.map((perk, j) => (
                  <motion.li
                    key={perk}
                    initial={{ opacity: 0, x: -15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 + j * 0.08 }}
                  >
                    {perk}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Special Category Awards */}
        <motion.div
          className="special-prizes"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <h3
            className="text-center"
            style={{ marginBottom: "var(--space-6)" }}
          >
            Special Awards
          </h3>

          <div className="special-grid">
            {specialPrizes.map((prize, i) => (
              <motion.div
                key={prize.title}
                className="card special-card"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -5, borderColor: "var(--clr-accent)" }}
              >
                <motion.div
                  className="special-icon"
                  whileHover={{ scale: 1.2, rotate: [0, -10, 10, 0] }}
                >
                  {prize.icon}
                </motion.div>
                <div className="special-title">{prize.title}</div>
                <div className="special-amount">{prize.amount}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
