import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const EventsPage = () => {
  const events = [
    {
      title: "Rashtriya Ekta Diwas",
      date: "31 Oct 2025",
      description:
        "Celebrating the birth anniversary of Sardar Vallabhbhai Patel with unity pledge and activities.",
      image: "/events/ekta-diwas.jpg",
    },
    {
      title: "Vigilance Awareness Week",
      date: "27 Oct - 02 Nov 2025",
      description:
        "A week-long campaign promoting integrity, transparency, and accountability.",
      image: "/events/vigilance-week.jpg",
    },
    {
      title: "Institution’s Innovation Day",
      date: "15 Oct 2025",
      description:
        "Showcasing innovative ideas and projects by students on Dr. A.P.J. Abdul Kalam’s birthday.",
      image: "/events/innovation-day.jpg",
    },
  ];

  const [index, setIndex] = useState(0);

  // Auto slide every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % events.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [events.length]);

  return (
    <section className="py-14 bg-gray-50 flex flex-col items-center">
      <h2 className="text-3xl font-bold mb-10 text-gray-800 text-center">
        College Events
      </h2>

      <div className="relative w-full max-w-5xl flex items-center justify-center overflow-hidden">
        <div className="flex gap-6">
          {events.map((event, i) => {
            const isActive = i === index;
            const isPrev = i === (index - 1 + events.length) % events.length;
            const isNext = i === (index + 1) % events.length;

            let scale = 0.8;
            let opacity = 0.5;
            let zIndex = 1;

            if (isActive) {
              scale = 1;
              opacity = 1;
              zIndex = 3;
            } else if (isPrev || isNext) {
              scale = 0.9;
              opacity = 0.8;
              zIndex = 2;
            }

            return (
              <motion.div
                key={i}
                className="relative rounded-2xl overflow-hidden shadow-lg bg-white"
                animate={{ scale, opacity }}
                transition={{ duration: 0.5 }}
                style={{
                  zIndex,
                  width: isActive ? "380px" : "300px",
                  height: isActive ? "420px" : "360px",
                }}
              >
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-56 object-cover"
                />
                <div className="p-5 text-center">
                  <p className="text-sm text-gray-500">{event.date}</p>
                  <h3 className="text-lg font-semibold text-gray-800 mt-1">
                    {event.title}
                  </h3>
                  <p className="text-gray-600 text-sm mt-2 line-clamp-3">
                    {event.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default EventsPage;