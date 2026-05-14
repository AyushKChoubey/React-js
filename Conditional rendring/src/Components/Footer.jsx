import { motion } from "motion/react";

const footerLinks = {
  event: [
    { name: "About", href: "#about" },
    { name: "Schedule", href: "#schedule" },
    { name: "Prizes", href: "#prizes" },
    { name: "Sponsors", href: "#sponsors" },
  ],
  resources: [
    { name: "FAQ", href: "#faq" },
    { name: "Code of Conduct", href: "#conduct" },
    { name: "Resources", href: "#resources" },
  ],
  connect: [
    { name: "Contact Us", href: "#contact" },
    { name: "Discord", href: "#discord" },
    { name: "Twitter", href: "#twitter" },
  ],
};

const socialLinks = [
  { icon: "𝕏", label: "Twitter" },
  { icon: "in", label: "LinkedIn" },
  { icon: "◉", label: "Discord" },
  { icon: "▶", label: "YouTube" },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        {/* Main Grid */}
        <div className="footer-grid">
          {/* Brand */}
          <motion.div
            className="footer-brand"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3>
              Design<span style={{ color: "var(--clr-mauve)" }}>&</span>
              Innovation
            </h3>
            <p>48 hours of creativity, collaboration, and innovation.</p>
            <div className="footer-social">
              {socialLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href="#"
                  className="social-link"
                  aria-label={link.label}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, type: "spring" }}
                  whileHover={{ y: -4, background: "var(--grad-accent)" }}
                  whileTap={{ scale: 0.9 }}
                >
                  {link.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Event Links */}
          <motion.div
            className="footer-links"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4>Event</h4>
            <ul>
              {footerLinks.event.map((link) => (
                <li key={link.name}>
                  <motion.a
                    href={link.href}
                    whileHover={{ x: 4, color: "var(--clr-mauve)" }}
                  >
                    {link.name}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Resources Links */}
          <motion.div
            className="footer-links"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4>Resources</h4>
            <ul>
              {footerLinks.resources.map((link) => (
                <li key={link.name}>
                  <motion.a
                    href={link.href}
                    whileHover={{ x: 4, color: "var(--clr-mauve)" }}
                  >
                    {link.name}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Connect Links */}
          <motion.div
            className="footer-links"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h4>Connect</h4>
            <ul>
              {footerLinks.connect.map((link) => (
                <li key={link.name}>
                  <motion.a
                    href={link.href}
                    whileHover={{ x: 4, color: "var(--clr-mauve)" }}
                  >
                    {link.name}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Newsletter */}
        <motion.div
          className="footer-newsletter"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <h4 className="newsletter-title">Stay in the loop</h4>
          <p className="newsletter-desc">
            Get hackathon updates straight to your inbox.
          </p>
          <div className="newsletter-form">
            <input
              type="email"
              placeholder="your@email.com"
              className="newsletter-input"
            />
            <motion.button
              className="btn btn-primary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Subscribe
            </motion.button>
          </div>
        </motion.div>

        {/* Bottom */}
        <motion.div
          className="footer-bottom"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <p>© 2026 Design & Innovation Hackathon. Made with 💜</p>
        </motion.div>
      </div>
    </footer>
  );
}
