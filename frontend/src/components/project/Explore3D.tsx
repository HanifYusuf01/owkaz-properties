import { useMemo, useRef, useState } from 'react';
import { Box, CalendarCheck, ExternalLink, Loader2, MessageCircle, Maximize2, X } from 'lucide-react';
import type { Explore3DConfig } from '../../features/projects/explore3d';

interface Explore3DProps {
  config: Explore3DConfig;
  onEnquire: () => void;
  onVisit: () => void;
}

const onSlowConnection = () => {
  const c = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  return !!c && (!!c.saveData || /(^|-)2g$|3g/.test(c.effectiveType ?? ''));
};

export const Explore3D = ({ config, onEnquire, onVisit }: Explore3DProps) => {
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const frame = useRef<HTMLIFrameElement>(null);
  const src = useMemo(() => (onSlowConnection() ? `${config.src}?lite=1` : config.src), [config.src]);
  const canFullscreen = typeof document !== 'undefined' && !!document.fullscreenEnabled;

  const start = () => { setLoaded(false); setOpen(true); };
  const stop = () => setOpen(false);

  return (
    <section aria-labelledby="explore-3d-title" className="mb-8">
      <div className="flex flex-wrap items-end justify-between gap-3 mb-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-teal">Explore in 3D</p>
          <h2 id="explore-3d-title" className="font-display text-2xl sm:text-3xl text-navy leading-tight">Walk around {config.title}</h2>
        </div>
        {open && (
          <div className="flex items-center gap-2">
            {canFullscreen ? (
              <button
                type="button"
                onClick={() => frame.current?.requestFullscreen?.()}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-border text-xs font-semibold text-navy hover:border-navy transition-colors"
              >
                <Maximize2 size={14} /> Full screen
              </button>
            ) : (
              <a
                href={src}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-border text-xs font-semibold text-navy hover:border-navy transition-colors"
              >
                <ExternalLink size={14} /> Open full page
              </a>
            )}
            <button
              type="button"
              onClick={stop}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-border text-xs font-semibold text-muted hover:border-navy hover:text-navy transition-colors"
            >
              <X size={14} /> Close
            </button>
          </div>
        )}
      </div>

      <div className="relative rounded-2xl overflow-hidden bg-navy shadow-lg h-[min(76svh,640px)] min-h-[480px] sm:h-[640px]">
        {open ? (
          <>
            <iframe
              ref={frame}
              src={src}
              title={`${config.title} in 3D`}
              allow="fullscreen"
              allowFullScreen
              onLoad={() => setLoaded(true)}
              className="absolute inset-0 w-full h-full border-0"
            />
            {!loaded && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-navy text-white" role="status">
                <Loader2 size={30} className="animate-spin text-teal-light" />
                <span className="text-sm text-white/80">Loading the 3D model</span>
              </div>
            )}
          </>
        ) : (
          <button
            type="button"
            onClick={start}
            aria-label={`Open the 3D viewer for ${config.title}`}
            className="group absolute inset-0 w-full h-full text-left"
          >
            <img src={config.poster} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
            <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/45 to-navy/10" />
            <span className="absolute top-4 left-4 text-[11px] font-semibold text-white bg-navy/60 backdrop-blur border border-white/20 rounded-full px-3 py-1.5">
              Artist's impression
            </span>
            <span className="absolute inset-x-0 bottom-0 p-5 sm:p-8 max-w-2xl block">
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-gold-light uppercase tracking-widest">
                <Box size={15} /> Interactive 3D
              </span>
              <span className="block font-display text-2xl sm:text-4xl text-white mt-2 leading-tight">See {config.title} from every side</span>
              <span className="block text-sm sm:text-base text-white/75 mt-2 leading-relaxed">
                Your renders with real depth: move your mouse or tilt your phone to look around. Fly to the balcony, the entrance or the street corner, switch to evening, night or rain, then step inside the living room, kitchen and master bedroom. A free-turning 3D model is one tap away.
              </span>
              <span className="inline-flex items-center gap-2 mt-5 px-6 py-3 rounded-xl bg-white text-navy text-sm font-bold group-hover:bg-cream transition-colors">
                <Box size={17} /> Start exploring
              </span>
              <span className="block text-[11px] text-white/50 mt-3">Loads only when you open it. Lite mode is built in for slow connections.</span>
            </span>
          </button>
        )}
      </div>

      <div className="grid sm:grid-cols-2 gap-3 mt-3">
        <button
          type="button"
          onClick={onEnquire}
          className="inline-flex items-center justify-center gap-2.5 py-3.5 rounded-xl bg-teal text-white text-sm font-bold hover:bg-teal-light transition-colors"
        >
          <MessageCircle size={17} /> Enquire about this property
        </button>
        <button
          type="button"
          onClick={onVisit}
          className="inline-flex items-center justify-center gap-2.5 py-3.5 rounded-xl border-2 border-navy text-navy text-sm font-bold hover:bg-navy hover:text-white transition-colors"
        >
          <CalendarCheck size={17} /> Book a viewing
        </button>
      </div>
    </section>
  );
};
