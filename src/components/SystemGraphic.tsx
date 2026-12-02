import { useId } from 'react';

export default function SystemGraphic() {
  const gapId = useId();
  return <svg className="hero-network" viewBox="0 0 320 200" fill="none" aria-hidden="true" focusable="false">
    <defs>
      <mask id={gapId}>
        <rect width="132" height="132" fill="white" />
        <path d="M54 70H78L124 126H100Z" fill="black" stroke="black" strokeWidth="9" />
      </mask>
    </defs>
    <g strokeWidth="12" strokeLinejoin="miter">
      <path className="quality-corner quality-corner-tl" d="M128 30H90V68" stroke="#B9A7FF" />
      <path className="quality-corner quality-corner-tr" d="M192 30H230V68" stroke="#B9A7FF" />
      <path className="quality-corner quality-corner-bl" d="M90 132V170H128" stroke="#B9A7FF" />
      <path className="quality-corner quality-corner-br" d="M192 170H230V132" stroke="#7C5CFF" />
    </g>
    <g className="quality-q">
      <g transform="translate(121 57.75) scale(.65)">
        <path fillRule="evenodd" mask={`url(#${gapId})`} fill="#F5F7FB" d="M116 60A56 56 0 1 1 4 60A56 56 0 1 1 116 60ZM96 60A36 36 0 1 0 24 60A36 36 0 1 0 96 60Z" />
        <path fill="#7C5CFF" d="M54 70H78L124 126H100Z" />
      </g>
    </g>
  </svg>;
}
