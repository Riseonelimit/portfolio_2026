type DoodleVariant = "tech" | "travel" | "anime" | "music" | "beyond";

export function WorldDoodles({ variant }: { variant: DoodleVariant }) {
  return (
    <div
      className={`theme-doodles theme-doodles--${variant}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
        {variant === "tech" ? (
          <g>
            <path
              className="theme-doodle__draw"
              pathLength="1"
              d="M92 196h180l62 62h180m-226 0v104h138l74 74h168"
            />
            <path
              className="theme-doodle__draw theme-doodle__draw--slow"
              pathLength="1"
              d="M1094 120v128l-66 66v160m0-50h168l72 72v126"
            />
            <circle cx="92" cy="196" r="9" />
            <circle cx="514" cy="258" r="9" />
            <circle cx="668" cy="436" r="9" />
            <circle cx="1094" cy="120" r="9" />
            <circle cx="1268" cy="622" r="9" />
            <path className="theme-doodle__pulse" d="M102 716h92l24-54 42 112 38-78h136" />
          </g>
        ) : null}

        {variant === "travel" ? (
          <g>
            <path
              className="theme-doodle__draw theme-doodle__draw--slow"
              pathLength="1"
              d="M-30 640c154-122 258-75 364-5s214 83 332-9 240-100 358-18 237 75 446-71"
            />
            <path
              className="theme-doodle__draw"
              pathLength="1"
              d="M40 699c147-91 257-59 354 1s213 69 316-12 233-74 337-4 229 63 417-53"
            />
            <path
              className="theme-doodle__float"
              d="M1165 150c-20 46-8 87 37 118M1165 150c21 35 55 51 101 44M1165 150c-38 9-66 32-83 69M1165 150c-2-42-18-72-50-91"
            />
            <circle className="theme-doodle__float" cx="1165" cy="150" r="22" />
            <path className="theme-doodle__rain" d="m184 142-18 33m76-61-18 33m75 4-18 33m-40 20-18 33" />
            <path
              className="theme-doodle__trail"
              d="M710 780c-83-85-27-161 29-217s55-130 4-196"
            />
          </g>
        ) : null}

        {variant === "anime" ? (
          <g>
            <path className="theme-doodle__slash" d="m70 690 415-503M146 754 522 286M1027 184l332 482M964 230l328 500" />
            <path
              className="theme-doodle__draw"
              pathLength="1"
              d="M624 105c67 37 108 91 123 163m21-193c71 50 108 109 111 179"
            />
            <circle className="theme-doodle__impact" cx="735" cy="437" r="144" />
            <circle className="theme-doodle__impact theme-doodle__impact--two" cx="735" cy="437" r="205" />
          </g>
        ) : null}

        {variant === "music" ? (
          <g>
            <path
              className="theme-doodle__pulse"
              d="M-20 492h168l42-92 58 190 73-246 69 206 48-104 64 46h118l44-67 65 130 54-90 71 27h172"
            />
            <path
              className="theme-doodle__draw theme-doodle__draw--slow"
              pathLength="1"
              d="M1142 176c-91 0-165 74-165 165v104m330 0V341c0-91-74-165-165-165"
            />
            <path className="theme-doodle__float" d="M974 418c-48 1-74 29-74 83s26 83 76 83m334-166c48 1 74 29 74 83s-26 83-76 83" />
            <path className="theme-doodle__note" d="M248 170v156c0 42-71 53-71 5 0-42 71-47 71-5m0-121 112-28v121c0 42-71 53-71 5 0-42 71-47 71-5V149Z" />
          </g>
        ) : null}

        {variant === "beyond" ? (
          <g>
            <path
              className="theme-doodle__draw theme-doodle__draw--slow"
              pathLength="1"
              d="M131 624c106-174 258-268 457-273s367 62 561 231"
            />
            <path className="theme-doodle__float" d="m1165 146 15 42 42 15-42 15-15 42-15-42-42-15 42-15Z" />
            <circle className="theme-doodle__orbit" cx="355" cy="234" r="96" />
            <circle className="theme-doodle__orbit theme-doodle__orbit--two" cx="355" cy="234" r="151" />
            <path className="theme-doodle__pulse" d="M893 709c57-83 112-96 166-38s111 52 184-35" />
          </g>
        ) : null}
      </svg>
    </div>
  );
}
