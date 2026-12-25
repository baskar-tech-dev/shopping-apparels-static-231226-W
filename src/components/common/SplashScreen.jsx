import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { brandConfig } from '../../config/brand.config';

const SILK_EASE = [0.22, 1, 0.36, 1];
const MIN_DISPLAY_MS = 1850;
const MAX_DISPLAY_MS = 2500;
const REDUCED_MOTION_MS = 850;

/**
 * Premium Fashion E-Commerce Splash Screen — COLOR NOVA
 * Uses the official Color Nova lockup (`/logo/logo-withtext.png`) paired with
 * lightweight layered SVG silk/fabric gradient ribbons, ambient soft lighting,
 * and a minimal gradient progress indicator.
 *
 * Mounts once at the App root outside `<Routes>` so it never replays during
 * SPA navigation or interferes with routing, cart, or homepage rendering.
 */
export function SplashScreen() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let minElapsed = false;
    let pageReady = document.readyState === 'complete';
    let dismissed = false;

    const dismiss = () => {
      if (dismissed) return;
      dismissed = true;
      setProgress(100);
      window.setTimeout(() => {
        setVisible(false);
      }, prefersReducedMotion ? 80 : 220);
    };

    const maybeDismiss = () => {
      if (minElapsed && pageReady) dismiss();
    };

    const handleLoad = () => {
      pageReady = true;
      setProgress((prev) => Math.max(prev, 92));
      maybeDismiss();
    };

    if (!pageReady) {
      window.addEventListener('load', handleLoad, { once: true });
    }

    // Smooth staged progress so the bar feels alive without lying or stalling
    const t1 = window.setTimeout(() => setProgress(34), prefersReducedMotion ? 40 : 260);
    const t2 = window.setTimeout(() => setProgress(68), prefersReducedMotion ? 220 : 880);
    const t3 = window.setTimeout(() => setProgress(90), prefersReducedMotion ? 450 : 1480);

    const minTimer = window.setTimeout(
      () => {
        minElapsed = true;
        maybeDismiss();
      },
      prefersReducedMotion ? REDUCED_MOTION_MS : MIN_DISPLAY_MS
    );

    // Hard safety cap so slow external resources never block site access
    const maxTimer = window.setTimeout(
      () => {
        dismiss();
      },
      prefersReducedMotion ? REDUCED_MOTION_MS + 150 : MAX_DISPLAY_MS
    );

    return () => {
      window.removeEventListener('load', handleLoad);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(minTimer);
      window.clearTimeout(maxTimer);
    };
  }, [prefersReducedMotion]);

  // Prevent background scrolling only while splash covers the viewport
  useEffect(() => {
    if (!visible) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="color-nova-splash"
          role="status"
          aria-live="polite"
          aria-label="Loading Color Nova"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: prefersReducedMotion ? 1 : 1.025,
            transition: { duration: prefersReducedMotion ? 0.25 : 0.6, ease: SILK_EASE },
          }}
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden select-none"
          style={{
            background:
              'linear-gradient(140deg, #FFFFFF 0%, #FDFBF8 48%, #F8F5F0 100%)',
          }}
        >
          {/* Step 1: Soft ambient silk light washes */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: prefersReducedMotion ? 0.25 : 0.75, ease: 'easeOut' }}
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 48% 42% at 8% 12%, rgba(0, 198, 247, 0.11), transparent 72%),' +
                'radial-gradient(ellipse 46% 40% at 92% 16%, rgba(255, 157, 0, 0.10), transparent 70%),' +
                'radial-gradient(ellipse 48% 44% at 14% 90%, rgba(113, 27, 219, 0.10), transparent 72%),' +
                'radial-gradient(ellipse 46% 42% at 88% 86%, rgba(242, 42, 145, 0.11), transparent 70%)',
            }}
          />

          {/* Step 2: Flowing silk/fabric-inspired gradient ribbons — corners & edges */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1440 900"
            preserveAspectRatio="xMidYMid slice"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            <defs>
              {/* Soft dimensional fabric shadows */}
              <filter id="cn-silk-shadow" x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow dx="0" dy="18" stdDeviation="24" floodColor="#101426" floodOpacity="0.10" />
              </filter>
              <filter id="cn-silk-blur" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="16" />
              </filter>

              {/* Signature Color Nova textile gradients */}
              <linearGradient id="cn-ribbon-tl-back" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#00C6F7" stopOpacity="0.34" />
                <stop offset="50%" stopColor="#245BFF" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#711BDB" stopOpacity="0.06" />
              </linearGradient>
              <linearGradient id="cn-ribbon-tl-front" x1="0%" y1="15%" x2="95%" y2="85%">
                <stop offset="0%" stopColor="#00C6F7" stopOpacity="0.88" />
                <stop offset="48%" stopColor="#245BFF" stopOpacity="0.82" />
                <stop offset="100%" stopColor="#711BDB" stopOpacity="0.62" />
              </linearGradient>

              <linearGradient id="cn-ribbon-tr-back" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FFD500" stopOpacity="0.38" />
                <stop offset="45%" stopColor="#FF9D00" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#E600A9" stopOpacity="0.06" />
              </linearGradient>
              <linearGradient id="cn-ribbon-tr-front" x1="100%" y1="10%" x2="10%" y2="90%">
                <stop offset="0%" stopColor="#FFD500" stopOpacity="0.86" />
                <stop offset="36%" stopColor="#FF9D00" stopOpacity="0.84" />
                <stop offset="72%" stopColor="#FF3D57" stopOpacity="0.78" />
                <stop offset="100%" stopColor="#E600A9" stopOpacity="0.62" />
              </linearGradient>

              <linearGradient id="cn-ribbon-bl-front" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#245BFF" stopOpacity="0.84" />
                <stop offset="45%" stopColor="#711BDB" stopOpacity="0.82" />
                <stop offset="82%" stopColor="#E600A9" stopOpacity="0.72" />
                <stop offset="100%" stopColor="#FF3D57" stopOpacity="0.45" />
              </linearGradient>
              <linearGradient id="cn-ribbon-bl-sheen" x1="0%" y1="80%" x2="100%" y2="20%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.55" />
                <stop offset="45%" stopColor="#FFFFFF" stopOpacity="0.16" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
              </linearGradient>

              <linearGradient id="cn-ribbon-br-back" x1="100%" y1="100%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="#F22A91" stopOpacity="0.34" />
                <stop offset="55%" stopColor="#FF9D00" stopOpacity="0.24" />
                <stop offset="100%" stopColor="#FFD500" stopOpacity="0.06" />
              </linearGradient>
              <linearGradient id="cn-ribbon-br-front" x1="100%" y1="88%" x2="5%" y2="12%">
                <stop offset="0%" stopColor="#711BDB" stopOpacity="0.72" />
                <stop offset="38%" stopColor="#E600A9" stopOpacity="0.82" />
                <stop offset="72%" stopColor="#FF3D57" stopOpacity="0.76" />
                <stop offset="100%" stopColor="#FFD500" stopOpacity="0.82" />
              </linearGradient>
              <linearGradient id="cn-satin-highlight" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.62" />
                <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.14" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Top-Left Silk Wave */}
            <motion.g
              initial={prefersReducedMotion ? { opacity: 0.9 } : { opacity: 0, x: -72, y: -42 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.95, ease: SILK_EASE, delay: 0.04 }}
              className="cn-ribbon-float-tl"
            >
              <path
                d="M-120,-40 C40,20 140,150 285,180 C410,206 510,120 600,-30 L-120,-40 Z"
                fill="url(#cn-ribbon-tl-back)"
                filter="url(#cn-silk-blur)"
              />
              <path
                d="M-110,95 C15,10 155,185 315,125 C418,86 490,15 565,-60 L450,-60 C385,18 320,66 235,72 C125,80 35,-12 -110,22 Z"
                fill="url(#cn-ribbon-tl-front)"
                filter="url(#cn-silk-shadow)"
              />
              <path
                d="M-105,62 C25,-4 150,148 308,98 C398,69 462,10 526,-55"
                fill="none"
                stroke="url(#cn-satin-highlight)"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            </motion.g>

            {/* Top-Right Warm Organza Wave */}
            <motion.g
              initial={prefersReducedMotion ? { opacity: 0.9 } : { opacity: 0, x: 76, y: -40 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 1.0, ease: SILK_EASE, delay: 0.1 }}
              className="cn-ribbon-float-tr"
            >
              <path
                d="M930,-40 C1020,105 1135,185 1290,210 C1385,225 1470,210 1560,170 L1560,-40 Z"
                fill="url(#cn-ribbon-tr-back)"
                filter="url(#cn-silk-blur)"
              />
              <path
                d="M1015,-55 C1070,68 1170,138 1288,162 C1378,180 1455,162 1550,115 L1550,215 C1440,262 1320,256 1212,216 C1092,172 1005,82 920,-55 Z"
                fill="url(#cn-ribbon-tr-front)"
                filter="url(#cn-silk-shadow)"
              />
              <path
                d="M975,-50 C1045,78 1152,162 1280,192 C1375,214 1465,204 1550,162"
                fill="none"
                stroke="url(#cn-satin-highlight)"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </motion.g>

            {/* Bottom-Left Deep Violet-Magenta Silk Drape */}
            <motion.g
              initial={prefersReducedMotion ? { opacity: 0.9 } : { opacity: 0, x: -70, y: 54 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 1.05, ease: SILK_EASE, delay: 0.12 }}
              className="cn-ribbon-float-bl"
            >
              <path
                d="M-110,640 C20,665 130,715 245,795 C315,844 385,895 450,960 L-110,960 Z"
                fill="url(#cn-ribbon-tl-back)"
                filter="url(#cn-silk-blur)"
              />
              <path
                d="M-120,695 C15,650 165,710 288,805 C358,860 432,892 525,925 L435,965 C345,935 270,896 198,842 C96,766 10,730 -120,765 Z"
                fill="url(#cn-ribbon-bl-front)"
                filter="url(#cn-silk-shadow)"
              />
              <path
                d="M-115,728 C12,688 148,738 265,826 C332,876 402,914 480,942"
                fill="none"
                stroke="url(#cn-ribbon-bl-sheen)"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            </motion.g>

            {/* Bottom-Right Luminous Silk Ribbon */}
            <motion.g
              initial={prefersReducedMotion ? { opacity: 0.9 } : { opacity: 0, x: 74, y: 56 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 1.0, ease: SILK_EASE, delay: 0.16 }}
              className="cn-ribbon-float-br"
            >
              <path
                d="M960,960 C1065,820 1190,745 1345,715 C1425,700 1495,672 1560,620 L1560,960 Z"
                fill="url(#cn-ribbon-br-back)"
                filter="url(#cn-silk-blur)"
              />
              <path
                d="M990,960 C1095,840 1215,770 1358,742 C1435,727 1498,696 1560,650 L1560,748 C1478,798 1390,822 1300,838 C1205,856 1138,895 1085,960 Z"
                fill="url(#cn-ribbon-br-front)"
                filter="url(#cn-silk-shadow)"
              />
              <path
                d="M1042,960 C1126,866 1228,808 1342,786 C1426,770 1496,742 1556,700"
                fill="none"
                stroke="url(#cn-satin-highlight)"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </motion.g>
          </svg>

          {/* Subtle center silk halo so the logo has pure airy focus */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 52% 48% at 50% 50%, rgba(255, 255, 255, 0.82) 0%, rgba(253, 251, 248, 0.35) 60%, transparent 100%)',
            }}
          />

          {/* Centered Brand Reveal Composition */}
          <div className="relative z-10 flex w-full max-w-[680px] flex-col items-center px-6 text-center">
            {/* Steps 3 & 4: Official Color Nova logo lockup — CN mark scales in, then wordmark sweeps smoothly */}
            <motion.div
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.9, y: 12 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: prefersReducedMotion ? 0.3 : 0.72, ease: SILK_EASE, delay: 0.22 }}
              className="relative w-full max-w-[270px] sm:max-w-[380px] md:max-w-[440px]"
            >
              <motion.img
                src={brandConfig.logo.withTextSrc}
                alt="Color Nova"
                width="1200"
                height="400"
                initial={
                  prefersReducedMotion
                    ? { opacity: 1 }
                    : { clipPath: 'inset(0 66% 0 0)' }
                }
                animate={{ clipPath: 'inset(0 0% 0 0)' }}
                transition={{
                  duration: prefersReducedMotion ? 0.01 : 0.68,
                  ease: [0.25, 0.9, 0.32, 1],
                  delay: prefersReducedMotion ? 0 : 0.56,
                }}
                className="mx-auto h-auto w-full object-contain mix-blend-multiply drop-shadow-[0_12px_28px_rgba(16,20,38,0.06)]"
                decoding="sync"
                fetchPriority="high"
              />
            </motion.div>

            {/* Step 5: Refined brand tagline */}
            <motion.p
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0.25 : 0.55,
                ease: SILK_EASE,
                delay: prefersReducedMotion ? 0.1 : 0.92,
              }}
              className="mt-5 sm:mt-6 font-sans text-[11px] sm:text-xs font-semibold uppercase tracking-[0.34em] text-[#101426]/85"
            >
              WEAR <span className="mx-1.5 text-[#F22A91]">•</span> EXPRESS{' '}
              <span className="mx-1.5 text-[#6B35DB]">•</span> SHINE
            </motion.p>

            {/* Supporting line */}
            <motion.p
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0.25 : 0.5,
                ease: SILK_EASE,
                delay: prefersReducedMotion ? 0.15 : 1.08,
              }}
              className="mt-2 font-sans text-xs sm:text-[13px] font-normal tracking-[0.06em] text-[#667085]"
            >
              Fashion for a Brighter You
            </motion.p>

            {/* Step 6: Minimal gradient loading bar */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0.2 : 0.45,
                ease: SILK_EASE,
                delay: prefersReducedMotion ? 0.15 : 1.12,
              }}
              className="mt-8 sm:mt-10 flex w-full max-w-[180px] sm:max-w-[220px] flex-col items-center gap-2.5"
            >
              <div className="relative h-[3px] w-full overflow-hidden rounded-full bg-[#101426]/[0.07]">
                <motion.div
                  className="h-full rounded-full cn-splash-bar-glow"
                  initial={{ width: '0%' }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.42, ease: SILK_EASE }}
                  style={{
                    background:
                      'linear-gradient(90deg, #087CF0 0%, #6B35DB 38%, #F22A91 72%, #FF9D00 100%)',
                  }}
                />
              </div>
              <span className="font-mono-spec text-[10px] font-medium uppercase tracking-[0.28em] text-[#667085]/90">
                Loading...
              </span>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
