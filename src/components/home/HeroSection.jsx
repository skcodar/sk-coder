import React from "react";
import { Link } from "react-router-dom";

export default function HeroSection() {
  return (
    <section
      aria-labelledby="hero-title"
      className="border-b border-violet-100 bg-violet-50/60"
    >
      <div className="mx-auto max-w-[1440px] grid w-full items-center gap-8 px-5 py-8 sm:px-8 md:min-h-[390px] md:grid-cols-[1.1fr_1fr] md:gap-12 lg:pl-10 lg:pr-14 xl:pl-12 xl:pr-16 lg:py-9">
        <div className="max-w-xl">
          <p className="mb-4 flex items-center gap-2.5 text-[10px] font-semibold tracking-[0.18em] text-violet-700 sm:text-[11px]">
            <span className="h-px w-6 bg-violet-400" aria-hidden="true" />
            WEB DEVELOPMENT &amp; CREATIVE CODE
          </p>
          <div className="ml-5">
            <h1
              id="hero-title"
              className="text-[38px] leading-[1.12] font-semibold tracking-[-0.045em] text-slate-900 sm:text-[44px] lg:text-[52px]"
            >
              Your ideas.
              <span className="block text-violet-600">Built for the web.</span>
            </h1>
            <p className="mt-4 max-w-md text-sm leading-6 text-slate-500">
              From thoughtful websites to practical projects, I turn your ideas
              into digital experiences that look good and work beautifully.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href="mailto:skcoder95@gmail.com"
                className="inline-flex min-h-11 items-center justify-center rounded-lg bg-violet-600 px-5 text-xs font-semibold text-white shadow-sm shadow-violet-600/20 transition hover:bg-violet-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-600"
              >
                Let’s talk
              </a>
              <Link
                to="/projects"
                className="inline-flex min-h-11 items-center justify-center rounded-lg border border-slate-200 bg-white px-5 text-xs font-semibold text-slate-600 transition hover:border-violet-200 hover:text-violet-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-600"
              >
                Explore projects{" "}
                <span className="ml-3" aria-hidden="true">
                  ↗
                </span>
              </Link>
            </div>
            <p className="mt-4 text-[10px] font-medium tracking-wide text-slate-400">
              Thoughtful design. Clean code. A personal touch.
            </p>
          </div>
        </div>

        <div
          className="relative hidden min-w-0 md:block"
          aria-label="Web development workspace"
        >
          <div
            className="absolute -inset-4 rounded-[32px] border border-violet-200/60"
            aria-hidden="true"
          />
          <div className="relative overflow-hidden rounded-2xl border border-white bg-white shadow-xl shadow-violet-900/10">
            <div className="flex h-9 items-center justify-between border-b border-slate-100 px-4">
              <div className="flex gap-1.5" aria-hidden="true">
                <span className="size-1.5 rounded-full bg-violet-200" />
                <span className="size-1.5 rounded-full bg-violet-300" />
                <span className="size-1.5 rounded-full bg-violet-400" />
              </div>
              <span className="font-mono text-[9px] text-slate-400">
                a little idea, brought to life
              </span>
              <span className="w-6" aria-hidden="true" />
            </div>
            <div className="relative h-[238px] overflow-hidden bg-slate-200 lg:h-[258px]">
              <img
                src="/assets/images/home-hero.png"
                alt="Laptop on a desk, ready for the next web development project"
                width="1980"
                height="1080"
                fetchPriority="high"
                className="absolute right-0 h-full w-[165%] max-w-none object-cover object-right"
              />
              <div className="absolute inset-0 bg-violet-950/10" />
              <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between rounded-xl border border-white/50 bg-white/95 px-4 py-3 backdrop-blur-sm">
                <div>
                  <p className="text-[11px] font-semibold text-slate-800">
                    Made with purpose.
                  </p>
                  <p className="mt-0.5 text-[10px] text-slate-500">
                    Designed to feel simple.
                  </p>
                </div>
                <span className="rounded-md bg-violet-50 px-2.5 py-1.5 font-mono text-[9px] text-violet-600">
                  &lt;create /&gt;
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
