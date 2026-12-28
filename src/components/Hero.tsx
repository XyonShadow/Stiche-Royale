import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Pause, Play } from "lucide-react";
import { products } from "../data/products";
import { formatNaira } from "../lib/format";
import { site } from "../data/site";

// To use your own hero video, put the file in /public and keep these names:
//   /public/hero.mp4   (required, H.264, ideally under 8MB, 10-20 seconds, no audio needed)
//   /public/hero.webm  (optional, smaller on some browsers)
// Until a video exists, the photo below plays with a slow zoom instead.
const VIDEO_MP4 = "/hero.mp4";
const VIDEO_WEBM = "/hero.webm";
const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&w=2000&q=80";

function useCountdown(target: string | null) {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    if (!target) return;
    const tick = () => setNow(Date.now());
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [target]);

  if (!target || now === null) return null;
  const diff = new Date(target).getTime() - now;
  if (Number.isNaN(diff) || diff <= 0) return null;

  const s = Math.floor(diff / 1000);
  return {
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
  };
}

const pad = (n: number) => String(n).padStart(2, "0");

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  // Respect "reduce motion": start paused for people who asked for less movement.
  const [paused, setPaused] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  const drop = useCountdown(site.nextDrop);
  const featured = products.find((p) => p.isNew) ?? products[0];

  function togglePlayback() {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      void v.play();
      setPaused(false);
    } else {
      v.pause();
      setPaused(true);
    }
  }

  return (
    <section className="relative h-[88svh] min-h-130 overflow-hidden bg-onyx text-cream">
      {/* Photo underneath: the fallback, and what shows while the video loads */}
      <img
        src={FALLBACK_IMAGE}
        alt=""
        fetchPriority="high"
        className="animate-slow-zoom absolute inset-0 h-full w-full object-cover object-top"
      />

      {!videoFailed && (
        <video
          ref={videoRef}
          autoPlay={!paused}
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          onCanPlay={() => setVideoReady(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${videoReady ? "opacity-100" : "opacity-0"}`}
        >
          <source src={VIDEO_WEBM} type="video/webm" onError={() => undefined} />
          <source src={VIDEO_MP4} type="video/mp4" onError={() => setVideoFailed(true)} />
        </video>
      )}

      {/* Shading keeps the nav and the text readable on any footage */}
      <div className="absolute inset-0 bg-linear-to-b from-onyx/70 via-transparent to-onyx/85" />
      <div className="absolute inset-0 bg-linear-to-r from-onyx/55 via-transparent to-transparent" />

      <div className="relative z-10 mx-auto flex h-full max-w-350 flex-col justify-end gap-8 px-6 pb-10 pt-40 lg:flex-row lg:items-end lg:justify-between lg:px-12 lg:pb-14">
        <div>
          <h1 className="max-w-3xl text-[clamp(2.75rem,7vw,6rem)] font-medium leading-[0.98] text-cream">
            Cut in Kano.
            <br />
            Worn everywhere.
          </h1>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <Link to="/shop/new" className="btn-cream">
              Shop new in
            </Link>
            <Link to="/bespoke" className="link-arrow text-cream">
              Bespoke
            </Link>
          </div>
        </div>

        <div className="flex flex-col items-start gap-4 lg:items-end">
          {drop && (
            <a
              href="#newsletter"
              className="group block border border-cream/30 bg-onyx/45 px-5 py-4 backdrop-blur-md transition-colors hover:border-cream/70"
              aria-label="Next drop countdown. Get notified."
            >
              <span className="block text-[13px] text-gold-light">Next drop in</span>
              <span className="mt-1 block font-display text-3xl tabular-nums text-cream" aria-hidden="true">
                {drop.days > 0 && <>{drop.days}d </>}
                {pad(drop.hours)}:{pad(drop.minutes)}:{pad(drop.seconds)}
              </span>
              <span className="mt-1 block text-[13px] text-cream/75 underline-offset-4 group-hover:underline">
                Get notified
              </span>
            </a>
          )}

          <div className="flex items-center gap-4">
            {!videoFailed && (
              <button
                type="button"
                onClick={togglePlayback}
                aria-label={paused ? "Play background video" : "Pause background video"}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/40 text-cream transition-colors hover:bg-cream hover:text-onyx"
              >
                {paused ? <Play size={15} /> : <Pause size={15} />}
              </button>
            )}

            {featured && (
              <Link
                to={`/products/${featured.id}`}
                className="group flex items-center gap-3 bg-cream p-2.5 pr-4 text-ink transition-transform duration-500 hover:-translate-y-0.5"
              >
                <img src={featured.image} alt="" className="h-14 w-11 shrink-0 bg-stone object-cover" />
                <span className="min-w-0">
                  <span className="block text-[12px] text-royal">Just in</span>
                  <span className="block text-[14px] font-medium leading-snug group-hover:text-royal">
                    {featured.name}
                  </span>
                  <span className="block text-[13px] text-ink/65">{formatNaira(featured.price)}</span>
                </span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
