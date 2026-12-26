import React from 'react';

/**
 * Full-width geometric SIMCON watermark placed as an absolute background
 * layer at the bottom of the footer. Rendered in a single white tone at
 * 5% opacity with no cropping, blocking, or screen-reader exposure.
 */
export const FooterWordmark: React.FC = () => {
  return (
    <div
      className="pointer-events-none select-none absolute inset-x-0 bottom-0 z-0 w-full overflow-hidden"
      aria-hidden="true"
    >
      <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1272 200"
          preserveAspectRatio="xMidYMid meet"
          className="w-full h-auto block mx-auto opacity-[0.05]"
          aria-hidden="true"
          focusable="false"
        >
          <defs>
            {/* Transparent cut masks so notched gaps match the SIMCON mark cleanly */}
            <mask id="simcon-mask-s" maskUnits="userSpaceOnUse">
              <rect x="0" y="0" width="1272" height="200" fill="white" />
              <rect x="64" y="148" width="10" height="34" fill="black" />
            </mask>
            <mask id="simcon-mask-m" maskUnits="userSpaceOnUse">
              <rect x="0" y="0" width="1272" height="200" fill="white" />
              <rect x="519" y="131" width="34" height="10" fill="black" />
            </mask>
            <mask id="simcon-mask-c" maskUnits="userSpaceOnUse">
              <rect x="0" y="0" width="1272" height="200" fill="white" />
              <rect x="723" y="18" width="10" height="34" fill="black" />
            </mask>
            <mask id="simcon-mask-o" maskUnits="userSpaceOnUse">
              <rect x="0" y="0" width="1272" height="200" fill="white" />
              <rect x="811" y="121" width="34" height="10" fill="black" />
              <rect x="862" y="148" width="10" height="34" fill="black" />
            </mask>
            <mask id="simcon-mask-n" maskUnits="userSpaceOnUse">
              <rect x="0" y="0" width="1272" height="200" fill="white" />
              <rect x="1225" y="58" width="34" height="10" fill="black" />
            </mask>
          </defs>

          {/* Single white tone composited uniformly at 5% opacity */}
          <g fill="none" stroke="#FFFFFF" strokeWidth="30" strokeLinecap="round" strokeLinejoin="round">
            {/* S */}
            <path
              d="M 206 35 L 54 35 Q 30 35 30 59 L 30 76 Q 30 100 54 100 L 182 100 Q 206 100 206 124 L 206 141 Q 206 165 182 165 L 30 165"
              mask="url(#simcon-mask-s)"
            />
            <path
              d="M 64 150 L 30 150 A 15 15 0 0 0 30 180 L 64 180 Z"
              fill="#FFFFFF"
              stroke="none"
            />

            {/* I */}
            <rect x="253" y="20" width="34" height="34" rx="10" fill="#FFFFFF" stroke="none" />
            <rect x="253" y="64" width="34" height="116" rx="10" fill="#FFFFFF" stroke="none" />

            {/* M */}
            <path
              d="M 334 165 L 334 47 Q 334 35 348 35 L 358 35 Q 368 35 375 44 L 435 131 L 495 44 Q 502 35 512 35 L 522 35 Q 536 35 536 47 L 536 165"
              mask="url(#simcon-mask-m)"
            />
            <path
              d="M 521 141 L 551 141 L 551 165 A 15 15 0 0 1 521 165 Z"
              fill="#FFFFFF"
              stroke="none"
            />

            {/* C */}
            <path
              d="M 766 35 L 630 35 Q 598 35 598 67 L 598 133 Q 598 165 630 165 L 766 165"
              mask="url(#simcon-mask-c)"
            />
            <path
              d="M 733 20 L 766 20 A 15 15 0 0 1 766 50 L 733 50 Z"
              fill="#FFFFFF"
              stroke="none"
            />

            {/* O */}
            <rect
              x="828"
              y="35"
              width="176"
              height="130"
              rx="34"
              mask="url(#simcon-mask-o)"
            />
            <path
              d="M 828 131 A 34 34 0 0 0 862 165"
              strokeLinecap="butt"
            />

            {/* N */}
            <path
              d="M 1066 165 L 1066 35 L 1078 35 L 1230 165 L 1242 165 L 1242 35"
              mask="url(#simcon-mask-n)"
            />
            <path
              d="M 1227 58 L 1257 58 L 1257 35 A 15 15 0 0 0 1227 35 Z"
              fill="#FFFFFF"
              stroke="none"
            />
          </g>
        </svg>
      </div>
    </div>
  );
};
