import { useState } from "react";
import { motion } from "motion/react";
import { CalendarDays, MapPin, Send, Users } from "lucide-react";
import { toast } from "sonner";
import SiteLayout from "@/components/SiteLayout";
import { BOOKING_IMAGE_URL, WHATSAPP_NUMBER, bookingOptions } from "@/content/siteContent";

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];
const sectionVariants = {
  hidden: { opacity: 0, y: 48 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
};

type BookingFormState = {
  fullName: string;
  phone: string;
  activity: string;
  mainDiveDate: string;
  diveDistance: string;
  totalPersons: string;
  diveLevel: string;
  message: string;
};

const Book = () => {
  const [form, setForm] = useState<BookingFormState>({
    fullName: "",
    phone: "",
    activity: bookingOptions[0]?.name ?? "",
    mainDiveDate: "",
    diveDistance: "Near reef",
    totalPersons: "2",
    diveLevel: "Beginner",
    message: "",
  });

  const handleChange = (field: keyof BookingFormState, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const message = [
      "Quick dive booking request",
      `Name: ${form.fullName}`,
      `Phone: ${form.phone}`,
      `Dive: ${form.activity}`,
      `Main dive date: ${form.mainDiveDate}`,
      `Dive distance/site: ${form.diveDistance}`,
      `Total persons: ${form.totalPersons}`,
      `Dive level: ${form.diveLevel}`,
      form.message ? `Notes: ${form.message}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noreferrer");
    toast.success("Quick dive request opened in WhatsApp");
  };

  return (
    <SiteLayout ctaHref="/contact" ctaLabel="Ask About Dates">
      <main className="px-4 pb-12 pt-28 md:px-8 md:pt-36">
        <motion.section
          className="grid gap-6 overflow-hidden border border-white/10 bg-[linear-gradient(135deg,rgba(255,255,255,0.88),rgba(191,230,255,0.78))] px-5 py-8 text-sky-950 shadow-[0_24px_70px_rgba(2,20,36,0.24)] backdrop-blur-md md:grid-cols-[0.9fr_1.1fr] md:px-8 md:py-10"
          initial="hidden"
          animate="visible"
          variants={sectionVariants}
        >
          <div>
            <p className="text-[10px] tracking-[0.32em] text-sky-600">Book</p>
            <h1 className="mt-3 font-serif text-4xl tracking-[0.08em] text-sky-950 md:text-6xl">
              Book Your Dive
            </h1>
            <p className="mt-6 max-w-xl text-[11px] leading-relaxed tracking-[0.16em] text-sky-950/72">
              Send your main diving date, dive distance or site request, and total persons. Rali will confirm the best
              underwater plan by WhatsApp.
            </p>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center gap-2 border border-sky-500 bg-sky-500 px-6 py-3 text-[11px] tracking-[0.2em] text-white transition-colors hover:bg-sky-600"
            >
              <Send className="h-4 w-4" />
              Quick WhatsApp
            </a>
          </div>

          <div className="grid gap-4 md:grid-cols-[1fr_0.9fr]">
            <motion.figure
              className="relative min-h-[20rem] overflow-hidden border border-white/40 bg-sky-950 md:min-h-full"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.08, duration: 0.7, ease }}
            >
              <img
                src={BOOKING_IMAGE_URL}
                alt="Diver underwater for Aqualune booking"
                className="h-full w-full object-cover"
                loading="eager"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-sky-950/74 via-sky-950/12 to-transparent" />
              <figcaption className="absolute bottom-4 left-4 max-w-[14rem] text-xs leading-relaxed tracking-[0.18em] text-white">
                Choose the dive, send your date, confirm by WhatsApp.
              </figcaption>
            </motion.figure>

            <div className="grid gap-3">
              {bookingOptions.map((option, index) => (
              <motion.article
                key={option.name}
                className="border border-sky-200/70 bg-white/62 p-4 shadow-[0_12px_36px_rgba(14,89,128,0.12)] backdrop-blur-sm"
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08, duration: 0.6, ease }}
              >
                <div className="flex items-start justify-between gap-4">
                  <h2 className="font-serif text-xl tracking-[0.12em] text-sky-950">{option.name}</h2>
                  <p className="text-[10px] tracking-[0.22em] text-sky-600">{option.price}</p>
                </div>
                <p className="mt-3 text-[10px] leading-relaxed tracking-[0.16em] text-sky-950/66">
                  {option.description}
                </p>
              </motion.article>
              ))}
            </div>
          </div>
        </motion.section>

        <motion.section
          className="mt-6 border border-white/10 bg-slate-950/70 px-5 py-10 backdrop-blur-xl md:px-8 md:py-12"
          initial="hidden"
          animate="visible"
          variants={sectionVariants}
        >
          <div className="grid gap-5 md:grid-cols-[1fr_20rem] md:items-end">
            <div>
              <p className="text-[10px] tracking-[0.32em] text-accent">Booking Form</p>
              <h2 className="mt-3 font-serif text-4xl tracking-[0.08em] text-white md:text-6xl">
                Quick Dive Data
              </h2>
              <p className="mt-4 max-w-xl text-[11px] leading-relaxed tracking-[0.16em] text-white/68">
                The form opens WhatsApp with the details ready to send.
              </p>
            </div>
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
                <option value="Deep Reef Diving" className="bg-slate-950">
                  Deep Reef Diving
                </option>
              </select>
            </label>
            <label className="flex flex-col gap-2">
              <span className="inline-flex items-center gap-2 text-[10px] tracking-[0.22em] text-white/58">
                <CalendarDays className="h-3.5 w-3.5" />
                Main Diving Date
              </span>
              <input
                type="date"
                value={form.mainDiveDate}
                onChange={(event) => handleChange("mainDiveDate", event.target.value)}
                className="rounded-[1.1rem] border border-white/10 bg-white/5 px-4 py-4 text-sm tracking-[0.08em] text-white outline-none transition-colors focus:border-accent"
                required
              />
            </label>
            <label className="flex flex-col gap-2">
              <span className="inline-flex items-center gap-2 text-[10px] tracking-[0.22em] text-white/58">
                <MapPin className="h-3.5 w-3.5" />
                Dive Distance / Site
              </span>
              <input
                type="text"
                value={form.diveDistance}
                onChange={(event) => handleChange("diveDistance", event.target.value)}
                className="rounded-[1.1rem] border border-white/10 bg-white/5 px-4 py-4 text-sm tracking-[0.08em] text-white outline-none transition-colors placeholder:text-white/30 focus:border-accent"
                placeholder="Near reef, cave, wreck, deep reef"
                required
              />
            </label>
            <label className="flex flex-col gap-2">
              <span className="inline-flex items-center gap-2 text-[10px] tracking-[0.22em] text-white/58">
                <Users className="h-3.5 w-3.5" />
                Total Persons
              </span>
              <input
                type="number"
                min="1"
                max="12"
                value={form.totalPersons}
                onChange={(event) => handleChange("totalPersons", event.target.value)}
                className="rounded-[1.1rem] border border-white/10 bg-white/5 px-4 py-4 text-sm tracking-[0.08em] text-white outline-none transition-colors focus:border-accent"
                required
              />
            </label>
            <label className="flex flex-col gap-2">
              <span className="text-[10px] tracking-[0.22em] text-white/58">Dive Level</span>
              <select
                value={form.diveLevel}
                onChange={(event) => handleChange("diveLevel", event.target.value)}
                className="rounded-[1.1rem] border border-white/10 bg-white/5 px-4 py-4 text-sm tracking-[0.08em] text-white outline-none transition-colors focus:border-accent"
              >
                {["Beginner", "Certified Open Water", "Advanced", "Rescue", "Dive Master"].map((level) => (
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
                placeholder="Share certification, hotel area, gear size, depth comfort, or special dive request."
              />
            </label>
            <div className="md:col-span-2">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 border border-accent bg-accent px-6 py-3 text-[11px] tracking-[0.2em] text-accent-foreground transition-colors hover:bg-white"
              >
                <Send className="h-4 w-4" />
                Quick Book Dive
              </button>
            </div>
          </form>
        </motion.section>
      </main>
    </SiteLayout>
  );
};

export default Book;
