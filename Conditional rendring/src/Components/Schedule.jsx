import { motion } from "motion/react";

const scheduleData = [
  {
    day: "Day 1",
    dayName: "Friday",
    events: [
      {
        time: "5:00 PM",
        title: "Check-in & Registration",
        desc: "Get your badge and swag",
      },
      {
        time: "6:30 PM",
        title: "Opening Ceremony",
        desc: "Welcome & theme reveal",
      },
      {
        time: "7:30 PM",
        title: "Team Formation",
        desc: "Find your dream team",
      },
      {
        time: "8:00 PM",
        title: "Hacking Begins!",
        desc: "Let the innovation start",
      },
    ],
  },
  {
    day: "Day 2",
    dayName: "Saturday",
    events: [
      {
        time: "9:00 AM",
        title: "Breakfast & Workshops",
        desc: "Design thinking session",
      },
      {
        time: "12:00 PM",
        title: "Lunch Break",
        desc: "Fuel up for more hacking",
      },
      {
        time: "2:00 PM",
        title: "Mentor Sessions",
        desc: "Get expert guidance",
      },
      { time: "6:00 PM", title: "Mini Demos", desc: "Share your progress" },
    ],
  },
  {
    day: "Day 3",
    dayName: "Sunday",
    events: [
      { time: "9:00 AM", title: "Final Sprint", desc: "Polish your project" },
      {
        time: "12:00 PM",
        title: "Submissions Close",
        desc: "Upload your demos",
      },
      { time: "2:00 PM", title: "Project Expo", desc: "Showcase to judges" },
      { time: "5:00 PM", title: "Awards Ceremony", desc: "Celebrate winners!" },
    ],
  },
];

// Stagger variants
const listVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const eventVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { type: "spring", stiffness: 100 },
  },
};

export default function Schedule() {
  return (
    <section className="schedule section" id="schedule">
      <div className="container">
        {/* Header */}
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="section-title">Event Schedule</h2>
          <p className="section-desc">
            48 hours packed with creativity, learning, and building.
          </p>
        </motion.div>

        {/* Schedule Days */}
        {scheduleData.map((day, dayIdx) => (
          <motion.div
            key={day.day}
            className="schedule-day"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: dayIdx * 0.1 }}
          >
            {/* Day Header */}
            <div className="day-header">
              <motion.div
                className="day-number"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                {dayIdx + 1}
              </motion.div>
              <div className="day-title">
                {day.day} - {day.dayName}
              </div>
            </div>

            {/* Events List */}
            <motion.div
              className="events-list"
              variants={listVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {day.events.map((event) => (
                <motion.div
                  key={event.title}
                  className="event-card"
                  variants={eventVariants}
                  whileHover={{
                    x: 5,
                    borderLeftColor: "var(--clr-accent)",
                    transition: { duration: 0.2 },
                  }}
                >
                  <div className="event-time">{event.time}</div>
                  <div className="event-title">{event.title}</div>
                  <p className="event-desc">{event.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
