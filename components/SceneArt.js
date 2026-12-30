export default function SceneArt({ caption }) {
  return (
    <figure className="scene">
      <div className="scene-art">
        <div className="sky" />
        <div className="sun" />
        <svg className="skyline" viewBox="0 0 400 190" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
          <g fill="#1B1216">
            <rect x="0" y="96" width="58" height="94" />
            <rect x="52" y="70" width="44" height="120" />
            <rect x="92" y="112" width="66" height="78" />
            <rect x="150" y="84" width="38" height="106" />
            <rect x="184" y="120" width="70" height="70" />
            <rect x="248" y="62" width="48" height="128" />
            <rect x="292" y="104" width="56" height="86" />
            <rect x="342" y="88" width="58" height="102" />
          </g>
          <g fill="#E8A87A" opacity=".55">
            <rect x="60" y="80" width="7" height="10" />
            <rect x="76" y="80" width="7" height="10" />
            <rect x="60" y="100" width="7" height="10" />
            <rect x="76" y="118" width="7" height="10" />
            <rect x="256" y="74" width="7" height="10" />
            <rect x="272" y="74" width="7" height="10" />
            <rect x="272" y="96" width="7" height="10" />
            <rect x="256" y="120" width="7" height="10" />
            <rect x="352" y="100" width="7" height="10" />
            <rect x="370" y="124" width="7" height="10" />
            <rect x="104" y="126" width="7" height="10" />
            <rect x="130" y="126" width="7" height="10" />
          </g>
          <g stroke="#1B1216" strokeWidth="1.6">
            <path d="M58 70h38M248 62h48" />
          </g>
        </svg>
        <div className="laundry">
          <i style={{ '--w': '16px', '--h': '22px', '--r': '-3deg', '--o': '.9' }} />
          <i style={{ '--w': '11px', '--h': '16px', '--r': '2deg', '--o': '.75' }} />
          <i style={{ '--w': '20px', '--h': '27px', '--r': '-1deg', '--o': '.85' }} />
          <i style={{ '--w': '9px', '--h': '13px', '--r': '3deg', '--o': '.7' }} />
          <i style={{ '--w': '14px', '--h': '19px', '--r': '-2deg', '--o': '.8' }} />
          <i style={{ '--w': '12px', '--h': '24px', '--r': '1deg', '--o': '.72' }} />
        </div>
        <div className="scene-grain" />
      </div>
      <figcaption>{caption || 'سطح بيت في بحري — ٧:٣١ الصبح'}</figcaption>
    </figure>
  );
}
