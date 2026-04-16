import React from "react";
import { motion } from "framer-motion";
import { UserPlus, Package, BadgeCheck, IndianRupee } from "lucide-react";
import "../styles/Process.scss";
const Process = () => {
  const steps = [
    {
      number: "1",
      icon: <UserPlus />,
      title: "Register & Onboard",
      description: "Farmers register through app or agents.",
      color: "green",
    },
    {
      number: "2",
      icon: <Package />,
      title: "List Your Produce",
      description: "Add harvest details with quality & quantity.",
      color: "cyan",
    },
    {
      number: "3",
      icon: <BadgeCheck />,
      title: "Get Matched",
      description: "Matched with verified buyers.",
      color: "orange",
    },
    {
      number: "4",
      icon: <IndianRupee />,
      title: "Get Paid",
      description: "Receive payment within 48 hours.",
      color: "blue",
    },
  ];

  return (
    <section className="process" id="process">
      <div className="container">
        
        <motion.div
          className="header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="label">THE PROCESS</span>
          <h2>How Direct Linkage Works</h2>
          <p>From registration to payment in simple steps.</p>
        </motion.div>

        <div className="timeline">
          {steps.map((step, i) => (
            <motion.div
              className="step"
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2, duration: 0.5 }}
              whileHover={{ y: -8 }}
            >
              <div className={`icon-box ${step.color}`}>
                {step.icon}
                <span className="step-number">{step.number}</span>
              </div>

              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="cta"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div>
            <h3>Ready to Join the Network?</h3>
            <p>Registration is free and simple.</p>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Register Now
          </motion.button>
        </motion.div>

      </div>
    </section>
  );
};

export default Process;