export function SvgFilters() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={{ position: 'absolute', width: 0, height: 0, pointerEvents: 'none' }}
    >
      <defs>
        <filter id="text-distort-sm" x="-2%" y="-2%" width="104%" height="104%">
          <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="1" result="t1" />
          <feDisplacementMap in="SourceGraphic" in2="t1" scale="0.35" xChannelSelector="R" yChannelSelector="G" />
        </filter>

        <filter id="text-distort-md" x="-2%" y="-2%" width="104%" height="104%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" result="t1" />
          <feDisplacementMap in="SourceGraphic" in2="t1" scale="0.55" xChannelSelector="R" yChannelSelector="G" />
        </filter>

        <filter id="text-distort-lg" x="-3%" y="-3%" width="106%" height="106%">
          <feTurbulence type="fractalNoise" baseFrequency="0.025" numOctaves="2" result="t1" />
          <feDisplacementMap in="SourceGraphic" in2="t1" scale="0.85" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
    </svg>
  );
}
