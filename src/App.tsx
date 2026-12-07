import { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { BrandLogo } from './components/BrandLogo';
import { ContactSection } from './components/ContactSection';
import { HeroVideoCarousel } from './components/HeroVideoCarousel';
import { JournalSection } from './components/JournalSection';
import { Navbar } from './components/Navbar';
import { ProjectShowcase } from './components/ProjectShowcase';
import {
  CLIENT_TESTIMONIALS,
  STUDIO_DISCIPLINES,
  STUDIO_METRICS,
} from './data/studioData';

export default function App() {
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const activeTestimonial = CLIENT_TESTIMONIALS[testimonialIdx];

  const prevTestimonial = () => {
    setTestimonialIdx(
      (prev) =>
        (prev - 1 + CLIENT_TESTIMONIALS.length) % CLIENT_TESTIMONIALS.length,
    );
  };

  const nextTestimonial = () => {
    setTestimonialIdx((prev) => (prev + 1) % CLIENT_TESTIMONIALS.length);
  };

  return (
    <div className="min-h-screen bg-white text-[#0A1633]">
      <Navbar />

      <main>
        {/* ================= HERO WITH WEB DEV VIDEO CAROUSEL ================= */}
        <section
          id="home"
          className="relative overflow-hidden bg-gradient-to-b from-white via-[#F6FAFF] to-[#EDF4FF] pt-28 pb-16 lg:pt-32 lg:pb-20"
        >
          <div className="mx-auto max-w-[1200px] px-6">
            <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left Column: Proposition & Primary Action */}
              <div className="flex flex-col justify-center lg:col-span-5">
                <p className="text-xs font-semibold tracking-widest text-[#1D4ED8] uppercase">
                  Idi Ayin, Ogun State · Web &amp; Brand Studio
                </p>

                <h1 className="mt-4 max-w-xl text-[clamp(2.25rem,3.8vw,3.35rem)] font-extrabold leading-[1.1] tracking-tight text-balance text-[#07153B]">
                  Designing clear brands &amp;{' '}
                  <span className="bg-gradient-to-r from-[#0B226B] via-[#174AB2] to-[#2563EB] bg-clip-text text-transparent">
                    dependable web
                  </span>{' '}
                  platforms.
                </h1>

                <p className="mt-5 max-w-lg text-base leading-relaxed text-[#3B4E73]">
                  Hello, I&apos;m Ezekiel Hephzibah Kolawole—founder of{' '}
                  <strong className="font-semibold text-[#0A1633]">
                    PrinceVicky Tech
                  </strong>
                  . I partner with businesses, churches, and schools to craft
                  distinctive brand identities, print publications, and fast,
                  responsive websites built from clean code.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href="#projects"
                    className="inline-flex min-h-[46px] items-center justify-center rounded-lg bg-gradient-to-r from-[#091E5E] via-[#13409A] to-[#2563EB] px-7 text-sm font-semibold whitespace-nowrap text-white shadow-[0_10px_26px_rgba(29,78,216,0.25)] transition-all duration-150 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                  >
                    Explore Selected Work
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex min-h-[46px] items-center justify-center rounded-lg border border-[#C7D8F4] bg-white px-6 text-sm font-semibold whitespace-nowrap text-[#0A2066] transition-colors duration-150 hover:border-[#1D4ED8] hover:bg-[#F5F9FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                  >
                    Start a Project
                  </a>
                </div>
              </div>

              {/* Right Column: Web Development Company Video Carousel */}
              <div className="lg:col-span-7">
                <HeroVideoCarousel />
              </div>
            </div>

            {/* Full-Width Metric Strip Below Hero Split */}
            <div className="mt-14 grid grid-cols-1 divide-y divide-[#D7E4F8] rounded-2xl border border-[#D7E4F8] bg-white shadow-[0_10px_30px_rgba(11,34,107,0.04)] sm:grid-cols-2 sm:divide-y-0 sm:divide-x lg:grid-cols-4">
              {STUDIO_METRICS.map((metric) => (
                <div key={metric.label} className="p-6">
                  <p className="font-mono text-2xl font-bold tracking-tight text-[#0A2066] tabular-nums">
                    {metric.value}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#0A1633]">
                    {metric.label}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#5A7099]">
                    {metric.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= SELECTED WORKS ================= */}
        <ProjectShowcase />

        {/* ================= STUDIO & CRAFT (BLUE GRADIENT BAND) ================= */}
        <section
          id="about"
          className="bg-gradient-to-br from-[#061238] via-[#0B256B] to-[#1649A8] py-24 text-white"
        >
          <div className="mx-auto max-w-[1200px] px-6">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold tracking-widest text-[#93C5FD] uppercase">
                  Studio &amp; Practice
                </p>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-balance text-white sm:text-4xl">
                  Thoughtful craftsmanship rooted in Nigerian storytelling.
                </h2>
                <div className="mt-6 space-y-4 text-base leading-relaxed text-[#DCE8FC]">
                  <p>
                    My studio began with designing event flyers and portraits
                    for local church gatherings and community milestones in Idi
                    Ayin, Ogun State. Over time, that commitment to clarity grew
                    into a multidisciplinary practice spanning corporate brand
                    identity, print publications, and full-stack web
                    development.
                  </p>
                  <p>
                    I hold a Bachelor of Theology and continue advancing my
                    technical education—bringing patience, structure, and
                    purpose to every client engagement whether building a
                    company website or preparing a 24-page booklet for press.
                  </p>
                </div>

                <div className="mt-8 border-t border-white/15 pt-6">
                  <p className="text-xs font-semibold tracking-wider text-[#93C5FD] uppercase">
                    Core Toolkit
                  </p>
                  <p className="mt-2 text-sm text-white/90">
                    CorelDRAW · Adobe Photoshop · Figma · HTML5 &amp; CSS3 ·
                    JavaScript &amp; React
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="divide-y divide-white/15 rounded-2xl border border-white/15 bg-white/[0.06] backdrop-blur-sm">
                  {STUDIO_DISCIPLINES.map((item) => (
                    <div
                      key={item.number}
                      className="flex flex-col gap-3 p-6 sm:flex-row sm:items-start sm:gap-6 sm:p-7"
                    >
                      <span className="font-mono text-sm font-semibold text-[#93C5FD] tabular-nums">
                        {item.number}.
                      </span>
                      <div className="flex-1">
                        <h3 className="text-lg font-bold tracking-tight text-white">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#D5E3FA]">
                          {item.description}
                        </p>
                        <p className="mt-2.5 text-xs font-medium text-[#93C5FD]">
                          {item.tools}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= CLIENT TESTIMONIALS ================= */}
        <section
          id="testimonials"
          className="border-t border-[#E2ECFA] bg-white py-24"
        >
          <div className="mx-auto max-w-[1000px] px-6">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold tracking-widest text-[#1D4ED8] uppercase">
                  Client Perspectives
                </p>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0A1633] sm:text-4xl">
                  Trusted by churches, schools, and businesses.
                </h2>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={prevTestimonial}
                  aria-label="Previous client testimonial"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#D4E1F5] bg-white text-[#0A1633] transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={nextTestimonial}
                  aria-label="Next client testimonial"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#D4E1F5] bg-white text-[#0A1633] transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="mt-10 rounded-2xl border border-[#DCE6F7] bg-gradient-to-br from-[#F8FBFF] to-[#EEF5FF] p-8 sm:p-12">
              <Quote className="h-8 w-8 text-[#1D4ED8]/40" />

              <blockquote className="mt-5 text-xl font-medium leading-relaxed text-[#0A1633] sm:text-2xl">
                &ldquo;{activeTestimonial.quote}&rdquo;
              </blockquote>

              <div className="mt-8 flex flex-col justify-between gap-4 border-t border-[#D7E4F8] pt-6 sm:flex-row sm:items-center">
                <div>
                  <p className="text-base font-bold text-[#0A1633]">
                    {activeTestimonial.name}
                  </p>
                  <p className="text-sm text-[#425475]">
                    {activeTestimonial.role} · {activeTestimonial.organization}
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <span className="text-xs font-medium text-[#1D4ED8]">
                    {activeTestimonial.projectType}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {CLIENT_TESTIMONIALS.map((item, idx) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setTestimonialIdx(idx)}
                        aria-label={`View testimonial from ${item.name}`}
                        className={`h-2 rounded-full transition-all duration-200 ${
                          idx === testimonialIdx
                            ? 'w-6 bg-[#1D4ED8]'
                            : 'w-2 bg-[#BFDBFE] hover:bg-[#93C5FD]'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= STUDIO JOURNAL ================= */}
        <JournalSection />

        {/* ================= CONTACT & COMMISSION ================= */}
        <ContactSection />
      </main>

      {/* ================= QUIET FOOTER ================= */}
      <footer className="border-t border-[#DCE6F7] bg-[#F7FAFF] py-12">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-8 px-6 md:flex-row md:items-center">
          <div>
            <a
              href="#home"
              aria-label="PrinceVicky Tech back to top"
              className="inline-flex items-center"
            >
              <BrandLogo size="footer" />
            </a>
            <p className="mt-2 text-xs text-[#5A7099]">
              Web Development &amp; Brand Design Studio · Idi Ayin, Ogun State,
              Nigeria
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-6 text-sm font-medium text-[#3B4E73]"
          >
            <a href="#home" className="hover:text-[#0A2066]">
              Home
            </a>
            <a href="#projects" className="hover:text-[#0A2066]">
              Work
            </a>
            <a href="#about" className="hover:text-[#0A2066]">
              Studio
            </a>
            <a href="#blog" className="hover:text-[#0A2066]">
              Journal
            </a>
            <a href="#contact" className="hover:text-[#0A2066]">
              Contact
            </a>
          </nav>

          <p className="text-xs text-[#5A7099]">
            &copy; {new Date().getFullYear()} PrinceVicky Tech. All rights
            reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
