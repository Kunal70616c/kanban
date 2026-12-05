"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { QUOTES, Quote } from "@/lib/quotes";

const LAST_KEY = "kanban:lastQuote";

export function QuoteBlock() {
  const [quote, setQuote] = useState<Quote | null>(null);

  // Picked after mount so the static HTML and the client never disagree
  useEffect(() => {
    let last = -1;
    try {
      last = Number(localStorage.getItem(LAST_KEY) ?? -1);
    } catch {}
    let i = Math.floor(Math.random() * QUOTES.length);
    if (i === last) i = (i + 1) % QUOTES.length; // never repeat on refresh
    try {
      localStorage.setItem(LAST_KEY, String(i));
    } catch {}
    setQuote(QUOTES[i]);
  }, []);

  return (
    <div className="mx-auto mt-4 min-h-20 max-w-xl">
      {quote && (
        <motion.figure
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <blockquote className="text-base italic leading-relaxed text-white/60 sm:text-lg">
            “{quote.text}”
          </blockquote>
          {quote.author && (
            <figcaption className="mt-2 text-xs uppercase tracking-widest text-white/30">
              {quote.author}
            </figcaption>
          )}
        </motion.figure>
      )}
    </div>
  );
}
