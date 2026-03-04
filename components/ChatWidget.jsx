"use client";
import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Phone, Mail, ChevronRight } from "lucide-react";

// ─── Knowledge base for auto-responses ───────────────────────────────────────
const KB = [
  {
    triggers: ["price", "cost", "how much", "pricing", "fee", "expensive", "afford"],
    answer:
      "Our journeys start from **$12,500 per person** for the Safari Immersion (7–10 days), **$15,000** for the Golf Pilgrimage (8–12 days), and **$18,500** for the Signature Journey (10–14 days). All prices include business class flights, private transfers, 5-star accommodation, and full personal hosting. Want me to get a specific proposal to you?",
  },
  {
    triggers: ["signature journey", "flagship", "best trip", "recommend", "most popular"],
    answer:
      "The **Signature Journey** is our most popular experience — South Africa & Zimbabwe over 10–14 days. It weaves together Kruger safari, Leopard Creek golf, Victoria Falls, and the Cape Winelands into one seamless journey. From $18,500 per person, fully hosted door-to-door.",
  },
  {
    triggers: ["safari", "big five", "kruger", "animal", "wildlife", "game drive", "leopard", "elephant", "lion"],
    answer:
      "Our safaris focus on **Kruger National Park** and **Hwange National Park** — two of Africa's finest. You'll have dawn and dusk game drives with expert trackers, staying in exclusive bush lodges. Big Five sightings are common, though never guaranteed (that's the beauty of the wild!).",
  },
  {
    triggers: ["golf", "course", "leopard creek", "gary player", "fairway", "round"],
    answer:
      "We play **Leopard Creek** (ranked in Africa's top 3, with views over the Crocodile River into Kruger), **Gary Player Country Club** at Sun City, and other world-class courses depending on your journey. The Golf Pilgrimage includes 5–7 championship rounds. Handicap of any level welcome!",
  },
  {
    triggers: ["victoria falls", "zimbabwe", "hwange", "harare"],
    answer:
      "Victoria Falls is one of the world's great natural wonders — we take you to both the Zambian and Zimbabwean sides for the full perspective. It's typically a 2-night stay in a lodge overlooking the Zambezi. We also visit Hwange National Park, Zimbabwe's largest game reserve.",
  },
  {
    triggers: ["cape town", "cape", "winelands", "stellenbosch", "table mountain"],
    answer:
      "The Cape is where we wind down the journey — Table Mountain, the Cape Peninsula, Stellenbosch and Franschhoek wine estates, and the most beautiful coastline in the world. Usually 3–4 nights at a 5-star Cape Town hotel, often with a private wine tasting arranged.",
  },
  {
    triggers: ["include", "included", "what's included", "cover", "flight", "transfer", "hotel", "accommodation", "lodge", "meal"],
    answer:
      "Every journey includes: ✈️ Business class flights, 🚗 private limo transfers, 🏨 5-star lodges & hotels, 🍽 all meals & beverages, 🦁 game drives, ⛳ golf rounds (where applicable), and **full personal hosting throughout**. We handle every detail — you just show up.",
  },
  {
    triggers: ["group", "private", "family", "corporate", "incentive", "friends", "how many"],
    answer:
      "We host groups of **4–16 travellers**. Private groups get exclusive lodges, custom itineraries, and complete privacy. If you organise a group of 12+, your own trip is **complimentary** — our way of saying thank you. Corporate and incentive groups are very welcome.",
  },
  {
    triggers: ["solo", "couple", "two", "just us", "honeymoon", "anniversary"],
    answer:
      "Absolutely — we host couples and small parties regularly. A couple typically joins a small group (4–8 travellers) unless you prefer a fully private journey. Honeymoons and anniversaries are especially special — just let us know and we'll arrange something memorable.",
  },
  {
    triggers: ["when", "best time", "season", "month", "year", "dry season", "wet"],
    answer:
      "The **best time for safari** is May–October (dry season) — animals concentrate around water and vegetation is sparse. **Best for golf** is April–September when temperatures are mild. **Cape Town** shines October–April. We run journeys year-round and can advise on the best dates for your priorities.",
  },
  {
    triggers: ["personally hosted", "host", "guide", "who", "founder", "accompany"],
    answer:
      "Every Safari Greens journey is personally hosted — meaning the founder accompanies your group from start to finish. Born in Zimbabwe, living in Massachusetts for 35+ years. No third-party guides, no group tour operators. Just someone who has spent a lifetime learning both worlds.",
  },
  {
    triggers: ["book", "reserve", "enquire", "start", "begin", "deposit", "payment", "how do i"],
    answer:
      "The easiest way is to fill in our **enquiry form** (click 'Book a Tour' above) and we'll respond within 24 hours with a personalised proposal. Alternatively, email us at info@safarigreens.com or call +1 (555) 234-5678. No obligations — just a conversation.",
  },
  {
    triggers: ["hello", "hi", "hey", "good morning", "good afternoon", "good evening"],
    answer:
      "Hello! Welcome to Safari Greens 🌍. I'm here to answer questions about our journeys to South Africa and Zimbabwe. What would you like to know? I can help with pricing, itineraries, inclusions, the best time to visit, or anything else.",
  },
];

const QUICK_QUESTIONS = [
  "What's included in the price?",
  "How much does the Signature Journey cost?",
  "What's the best time to visit?",
  "Do you host private groups?",
];

function getBotResponse(userMessage) {
  const lower = userMessage.toLowerCase();
  for (const { triggers, answer } of KB) {
    if (triggers.some((t) => lower.includes(t))) {
      return answer;
    }
  }
  return "That's a great question! I'd love to give you a precise answer — the best way is to speak directly with our host. You can email **info@safarigreens.com** or call **+1 (555) 234-5678**, and we'll get back to you within a few hours. Alternatively, fill in our booking form and we'll craft a personalised response.";
}

// Simple markdown bold renderer
function renderMd(text) {
  const parts = text.split(/\*\*(.*?)\*\*/g);
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i} className="font-semibold">
        {part}
      </strong>
    ) : (
      <span key={i}>{part}</span>
    )
  );
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      from: "bot",
      text: "Welcome to Safari Greens! 🌍 I can answer questions about our journeys, pricing, and what's included. What would you like to know?",
      ts: Date.now(),
    },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [unread, setUnread] = useState(1);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  // Auto-open prompt after 30s if never opened
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!open) setUnread((u) => Math.max(u, 1));
    }, 30000);
    return () => clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    if (open) {
      setUnread(0);
      setTimeout(() => inputRef.current?.focus(), 200);
    }
  }, [open]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  const sendMessage = async (text) => {
    if (!text.trim()) return;
    const userMsg = { from: "user", text: text.trim(), ts: Date.now() };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setTyping(true);

    await new Promise((r) => setTimeout(r, 900 + Math.random() * 600));

    const response = getBotResponse(text);
    setMessages((m) => [...m, { from: "bot", text: response, ts: Date.now() }]);
    setTyping(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <>
      {/* Floating button */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
        {/* Tooltip bubble (shows before first open) */}
        {!open && (
          <div className="bg-forest text-ivory text-sm px-4 py-2 rounded-2xl rounded-br-sm shadow-lg max-w-[200px] text-center animate-fade-up">
            Questions? We&apos;re here to help!
          </div>
        )}

        <button
          onClick={() => setOpen((o) => !o)}
          className="relative w-14 h-14 bg-earth hover:bg-earth-light text-ivory rounded-full shadow-xl flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95"
          aria-label={open ? "Close chat" : "Open chat"}
        >
          {open ? <X size={22} /> : <MessageCircle size={22} />}
          {unread > 0 && !open && (
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
              {unread}
            </span>
          )}
        </button>
      </div>

      {/* Chat panel */}
      {open && (
        <div className="fixed bottom-24 right-6 z-50 w-[360px] max-w-[calc(100vw-3rem)] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-gray-100"
          style={{ height: "520px" }}>
          {/* Header */}
          <div className="bg-forest px-5 py-4 flex items-center justify-between flex-shrink-0">
            <div className="flex items-center gap-3">
              <div className="relative w-9 h-9 bg-earth rounded-full flex items-center justify-center text-ivory font-serif text-sm font-medium">
                SG
                <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-400 rounded-full border-2 border-forest" />
              </div>
              <div>
                <p className="text-ivory text-sm font-medium">Safari Greens</p>
                <p className="text-ivory/60 text-xs">Typically replies in minutes</p>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="text-ivory/60 hover:text-ivory transition-colors"
              aria-label="Close chat"
            >
              <X size={18} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-gray-50">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${msg.from === "user" ? "justify-end" : "justify-start"}`}
              >
                {msg.from === "bot" && (
                  <div className="w-7 h-7 bg-forest rounded-full flex items-center justify-center text-ivory text-xs font-serif mr-2 mt-1 flex-shrink-0">
                    SG
                  </div>
                )}
                <div
                  className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                    msg.from === "user"
                      ? "bg-earth text-ivory rounded-br-sm"
                      : "bg-white text-charcoal shadow-sm rounded-bl-sm"
                  }`}
                >
                  {renderMd(msg.text)}
                </div>
              </div>
            ))}

            {typing && (
              <div className="flex justify-start">
                <div className="w-7 h-7 bg-forest rounded-full flex items-center justify-center text-ivory text-xs font-serif mr-2 flex-shrink-0">
                  SG
                </div>
                <div className="bg-white px-4 py-3 rounded-2xl rounded-bl-sm shadow-sm flex gap-1 items-center">
                  <span className="w-2 h-2 bg-charcoal/30 rounded-full animate-bounce [animation-delay:0ms]" />
                  <span className="w-2 h-2 bg-charcoal/30 rounded-full animate-bounce [animation-delay:150ms]" />
                  <span className="w-2 h-2 bg-charcoal/30 rounded-full animate-bounce [animation-delay:300ms]" />
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Quick questions */}
          {messages.length <= 2 && (
            <div className="px-4 py-2 bg-gray-50 border-t border-gray-100 flex-shrink-0">
              <p className="text-xs text-charcoal/40 mb-2">Quick questions:</p>
              <div className="flex flex-wrap gap-1.5">
                {QUICK_QUESTIONS.map((q) => (
                  <button
                    key={q}
                    onClick={() => sendMessage(q)}
                    className="text-xs bg-white border border-gray-200 text-charcoal/70 px-2.5 py-1.5 rounded-full hover:border-earth hover:text-earth transition-colors"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Contact bar */}
          <div className="px-4 py-2 bg-ivory border-t border-ivory-dark flex gap-4 flex-shrink-0">
            <a
              href="tel:+15552345678"
              className="flex items-center gap-1.5 text-xs text-charcoal/50 hover:text-earth transition-colors"
            >
              <Phone size={12} /> Call us
            </a>
            <a
              href="mailto:info@safarigreens.com"
              className="flex items-center gap-1.5 text-xs text-charcoal/50 hover:text-earth transition-colors"
            >
              <Mail size={12} /> Email us
            </a>
            <a
              href="#book"
              onClick={() => setOpen(false)}
              className="flex items-center gap-1.5 text-xs text-charcoal/50 hover:text-earth transition-colors ml-auto"
            >
              Book a tour <ChevronRight size={12} />
            </a>
          </div>

          {/* Input */}
          <form
            onSubmit={handleSubmit}
            className="px-4 py-3 bg-white border-t border-gray-100 flex gap-2 flex-shrink-0"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask anything about our journeys…"
              className="flex-1 text-sm text-charcoal placeholder:text-charcoal/30 focus:outline-none"
            />
            <button
              type="submit"
              disabled={!input.trim() || typing}
              className="w-8 h-8 bg-earth disabled:bg-earth/30 text-ivory rounded-full flex items-center justify-center transition-colors flex-shrink-0"
              aria-label="Send message"
            >
              <Send size={14} />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
