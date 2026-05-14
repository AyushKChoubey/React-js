import { motion } from "motion/react";

export default function Register() {
  return (
    <section className="register" id="register">
      <div className="container">
        <motion.div
          className="register-card"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 100 }}
        >
          {/* Floating Badge */}
          <motion.div
            className="register-badge"
            initial={{ y: -10, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            animate={{ y: [0, -4, 0] }}
          >
            🎉 Limited Spots
          </motion.div>

          {/* Emoji */}
          <motion.div
            className="register-emoji"
            animate={{ rotate: [0, -5, 5, 0], scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            🚀
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Ready to Innovate?
          </motion.h2>

          <motion.p
            className="register-desc"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            Secure your spot at the most creative hackathon of 2026.
            Registration closes March 10th!
          </motion.p>

          {/* Quick Perks */}
          <motion.div
            className="register-perks"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            {[
              { icon: "🎓", text: "Free for students" },
              { icon: "🍕", text: "Food provided" },
              { icon: "🎁", text: "Swag included" },
            ].map((perk) => (
              <motion.div
                key={perk.text}
                className="perk"
                whileHover={{ scale: 1.05 }}
              >
                <span>{perk.icon}</span>
                <span>{perk.text}</span>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA Button */}
          <motion.a
            href="#"
            className="btn btn-primary btn-lg"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, type: "spring" }}
            whileHover={{ scale: 1.08, y: -3 }}
            whileTap={{ scale: 0.95 }}
          >
            Register Now →
          </motion.a>

          {/* Counter */}
          <motion.p
            className="register-count"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
          >
            Already <strong>347</strong> hackers registered!
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
