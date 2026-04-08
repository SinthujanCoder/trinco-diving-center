import { useState } from "react";
import { motion } from "motion/react";
import { toast } from "sonner";
import SiteLayout from "@/components/SiteLayout";
import { bookingOptions } from "@/content/siteContent";

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];
const sectionVariants = {
  hidden: { opacity: 0, y: 48 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
};

type BookingFormState = {
  fullName: string;
  email: string;
  phone: string;
  activity: string;
  preferredDate: string;
  guests: string;
  experienceLevel: string;
  message: string;
};

const Book = () => {
  const [form, setForm] = useState<BookingFormState>({
    fullName: "",
    email: "",
    phone: "",
    activity: bookingOptions[0]?.name ?? "",
    preferredDate: "",
    guests: "2",
    experienceLevel: "Beginner",
    message: "",
  });

  const handleChange = (field: keyof BookingFormState, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    toast.success("Booking request drafted", {
      description: "This is a frontend-only form for now. Connect it to email, WhatsApp, or your booking backend later.",
    });
  };

  return (
    <SiteLayout ctaHref="/contact" ctaLabel="Ask About Dates">
      <main className="px-4 pb-12 pt-28 md:px-8 md:pt-36">
        <motion.section
          className="grid gap-6 rounded-[2rem] border border-white/10 bg-[linear-gradient(135deg,rgba(3,19,34,0.92),rgba(13,60,92,0.75))] px-5 py-12 backdrop-blur-xl md:grid-cols-[0.95fr_1.05fr] md:px-8 md:py-16"
          initial="hidden"
          animate="visible"
          variants={sectionVariants}
        >
          <div>
            <p className="text-[10px] tracking-[0.32em] text-accent">Book</p>
            <h1 className="mt-3 font-serif text-4xl tracking-[0.08em] text-white md:text-6xl">
              Reserve Your Water Time
            </h1>
            <p className="mt-6 max-w-xl text-[11px] leading-relaxed tracking-[0.16em] text-white/74">
              Choose a Trincomalee activity, send your level, and we will confirm weather, pickup, and equipment
              sizing within the same day.
            </p>
            <a
              href="mailto:hello@reefline.example?subject=Book%20a%20Dive"
              className="mt-8 inline-flex items-center justify-center border border-accent bg-accent px-6 py-3 text-[11px] tracking-[0.2em] text-accent-foreground transition-colors hover:bg-white"
            >
              Start A Booking Request
            </a>
          </div>

          <div className="grid gap-4">
            {bookingOptions.map((option, index) => (
              <motion.article
                key={option.name}
                className="rounded-[1.5rem] border border-white/10 bg-slate-950/40 p-5"
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08, duration: 0.6, ease }}
              >
                <div className="flex items-start justify-between gap-4">
                  <h2 className="font-serif text-2xl tracking-[0.12em] text-white">{option.name}</h2>
                  <p className="text-[11px] tracking-[0.22em] text-accent">{option.price}</p>
                </div>
                <p className="mt-4 text-[11px] leading-relaxed tracking-[0.16em] text-white/68">
                  {option.description}
                </p>
              </motion.article>
            ))}
          </div>
        </motion.section>

        <motion.section
          className="mt-6 rounded-[2rem] border border-white/10 bg-slate-950/72 px-5 py-12 backdrop-blur-xl md:px-8 md:py-16"
          initial="hidden"
          animate="visible"
          variants={sectionVariants}
        >
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[10px] tracking-[0.32em] text-accent">Booking Form</p>
              <h2 className="mt-3 font-serif text-4xl tracking-[0.08em] text-white md:text-6xl">
                Send Your Dive Request
              </h2>
            </div>
            <p className="max-w-xl text-[11px] leading-relaxed tracking-[0.16em] text-white/68">
              Frontend-only for now, but fully structured for email, WhatsApp, or backend integration later.
            </p>
          </div>

          <form className="mt-10 grid gap-4 md:grid-cols-2" onSubmit={handleSubmit}>
            <label className="flex flex-col gap-2">
              <span className="text-[10px] tracking-[0.22em] text-white/58">Full Name</span>
              <input
                type="text"
                value={form.fullName}
                onChange={(event) => handleChange("fullName", event.target.value)}
                className="rounded-[1.1rem] border border-white/10 bg-white/5 px-4 py-4 text-sm tracking-[0.08em] text-white outline-none transition-colors placeholder:text-white/30 focus:border-accent"
                placeholder="Your full name"
                required
              />
            </label>
            <label className="flex flex-col gap-2">
              <span className="text-[10px] tracking-[0.22em] text-white/58">Email</span>
              <input
                type="email"
                value={form.email}
                onChange={(event) => handleChange("email", event.target.value)}
                className="rounded-[1.1rem] border border-white/10 bg-white/5 px-4 py-4 text-sm tracking-[0.08em] text-white outline-none transition-colors placeholder:text-white/30 focus:border-accent"
                placeholder="you@example.com"
                required
              />
            </label>
            <label className="flex flex-col gap-2">
              <span className="text-[10px] tracking-[0.22em] text-white/58">Phone / WhatsApp</span>
              <input
                type="tel"
                value={form.phone}
                onChange={(event) => handleChange("phone", event.target.value)}
                className="rounded-[1.1rem] border border-white/10 bg-white/5 px-4 py-4 text-sm tracking-[0.08em] text-white outline-none transition-colors placeholder:text-white/30 focus:border-accent"
                placeholder="+94 ..."
                required
              />
            </label>
            <label className="flex flex-col gap-2">
              <span className="text-[10px] tracking-[0.22em] text-white/58">Activity</span>
              <select
                value={form.activity}
                onChange={(event) => handleChange("activity", event.target.value)}
                className="rounded-[1.1rem] border border-white/10 bg-white/5 px-4 py-4 text-sm tracking-[0.08em] text-white outline-none transition-colors focus:border-accent"
              >
                {bookingOptions.map((option) => (
                  <option key={option.name} value={option.name} className="bg-slate-950">
                    {option.name}
                  </option>
                ))}
                <option value="Snorkel & Blue-Water Run" className="bg-slate-950">
                  Snorkel & Blue-Water Run
                </option>
              </select>
            </label>
            <label className="flex flex-col gap-2">
              <span className="text-[10px] tracking-[0.22em] text-white/58">Preferred Date</span>
              <input
                type="date"
                value={form.preferredDate}
                onChange={(event) => handleChange("preferredDate", event.target.value)}
                className="rounded-[1.1rem] border border-white/10 bg-white/5 px-4 py-4 text-sm tracking-[0.08em] text-white outline-none transition-colors focus:border-accent"
                required
              />
            </label>
            <label className="flex flex-col gap-2">
              <span className="text-[10px] tracking-[0.22em] text-white/58">Number Of Guests</span>
              <input
                type="number"
                min="1"
                max="12"
                value={form.guests}
                onChange={(event) => handleChange("guests", event.target.value)}
                className="rounded-[1.1rem] border border-white/10 bg-white/5 px-4 py-4 text-sm tracking-[0.08em] text-white outline-none transition-colors focus:border-accent"
                required
              />
            </label>
            <label className="flex flex-col gap-2">
              <span className="text-[10px] tracking-[0.22em] text-white/58">Experience Level</span>
              <select
                value={form.experienceLevel}
                onChange={(event) => handleChange("experienceLevel", event.target.value)}
                className="rounded-[1.1rem] border border-white/10 bg-white/5 px-4 py-4 text-sm tracking-[0.08em] text-white outline-none transition-colors focus:border-accent"
              >
                {["Beginner", "Certified Open Water", "Advanced", "Freediver", "Snorkeler"].map((level) => (
                  <option key={level} value={level} className="bg-slate-950">
                    {level}
                  </option>
                ))}
              </select>
            </label>
            <label className="flex flex-col gap-2 md:col-span-2">
              <span className="text-[10px] tracking-[0.22em] text-white/58">Message</span>
              <textarea
                value={form.message}
                onChange={(event) => handleChange("message", event.target.value)}
                className="min-h-40 rounded-[1.1rem] border border-white/10 bg-white/5 px-4 py-4 text-sm tracking-[0.08em] text-white outline-none transition-colors placeholder:text-white/30 focus:border-accent"
                placeholder="Share certifications, hotel area, gear needs, or preferred departure."
              />
            </label>
            <div className="md:col-span-2">
              <button
                type="submit"
                className="inline-flex items-center justify-center border border-accent bg-accent px-6 py-3 text-[11px] tracking-[0.2em] text-accent-foreground transition-colors hover:bg-white"
              >
                Submit Booking Request
              </button>
            </div>
          </form>
        </motion.section>
      </main>
    </SiteLayout>
  );
};

export default Book;
