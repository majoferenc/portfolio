"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ButtonWrapper } from "../../components/SpotlightButton/SpotlightButton";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [surName, setSurName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [message, setMessage] = useState("");
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setName("");
    setSurName("");
    setEmail("");
    setPhoneNumber("");
    setMessage("");
  };

  return (
    <>
      <div className="pt-20 md:pt-40">
        <motion.h2
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8, ease: "easeInOut" }}
          className="text-primary-800 mb-8 bg-gradient-to-br from-gray-300 to-gray-500 bg-clip-text text-center text-3xl font-bold md:text-6xl"
        >
          Get in Touch
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8, ease: "easeInOut" }}
          className="text-primary-800 mb-8 bg-gradient-to-br from-gray-300 to-gray-500 bg-clip-text text-center text-sm font-bold md:text-sm"
        >
          Coming soon (Searching for better server hosting)
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8, ease: "easeInOut" }}
          className="backdrop-blur-4xl mx-auto max-w-lg rounded-lg p-8 shadow-xl/30 dark:border-white/50"
        >
          <form onSubmit={handleSubmit}>
            <div className="mb-4 flex">
              <div className="mb-2 p-2">
                <div className="relative flex w-full max-w-md items-center gap-2 rounded-full border bg-gradient-to-br from-white/20 to-white/5 py-1.5 pr-1.5 pl-6 dark:border-white/20">
                  <input
                    type="text"
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="text-primary-800 w-full bg-transparent text-sm font-bold focus:outline-0"
                    required
                  />
                </div>
              </div>
              <div className="mb-2 p-2">
                <div className="relative flex w-full max-w-md items-center gap-2 rounded-full border bg-gradient-to-br from-white/20 to-white/5 py-1.5 pr-1.5 pl-6 dark:border-white/20">
                  <input
                    type="text"
                    id="surname"
                    disabled
                    value={surName}
                    onChange={(e) => setSurName(e.target.value)}
                    placeholder="Your surname"
                    className="text-primary-800 w-full bg-transparent text-sm font-bold focus:outline-0"
                    required
                  />
                </div>
              </div>
            </div>

            <div className="mb-4 flex">
              <div className="mb-4 p-2">
                <div className="relative flex w-full max-w-md items-center gap-2 rounded-full border bg-gradient-to-br from-white/20 to-white/5 py-1.5 pr-1.5 pl-6 dark:border-white/20">
                  <input
                    type="email"
                    id="email"
                    disabled
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email"
                    className="text-primary-800 w-full bg-transparent text-sm font-bold focus:outline-0"
                    required
                  />
                </div>
              </div>
              <div className="mb-4 p-2">
                <div className="relative flex w-full max-w-md items-center gap-2 rounded-full border bg-gradient-to-br from-white/20 to-white/5 py-1.5 pr-1.5 pl-6 dark:border-white/20">
                  <input
                    type="tel"
                    id="phone"
                    disabled
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder="Your phone number"
                    className="text-primary-800 w-full bg-transparent text-sm font-bold focus:outline-0"
                  />
                </div>
              </div>
            </div>

            <div className="mb-4 p-2">
              <div className="relative flex w-full max-w-md items-center gap-2 border bg-gradient-to-br from-white/20 to-white/5 py-1.5 pr-1.5 pl-6 dark:border-white/20">
                <textarea
                  id="message"
                  disabled
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Your message"
                  className="text-primary-800 w-full bg-transparent text-sm font-bold focus:outline-0"
                  rows={5}
                  required
                />
              </div>
            </div>

            <div className="px-6 py-2 text-center transition-colors">
              <ButtonWrapper buttonText="Send Message" disabled={true} />
            </div>
          </form>
        </motion.div>
      </div>
    </>
  );
}
