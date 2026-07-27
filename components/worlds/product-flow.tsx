"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";

export function ProductFlow() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const codingOpacity = useTransform(
    scrollYProgress,
    [0, 0.07, 0.27, 0.37],
    [0, 1, 1, 0],
  );
  const pauseOpacity = useTransform(
    scrollYProgress,
    [0.31, 0.42, 0.58, 0.69],
    [0, 1, 1, 0],
  );
  const wonderOpacity = useTransform(
    scrollYProgress,
    [0.63, 0.74, 1],
    [0, 1, 1],
  );

  const codingDraw = useTransform(scrollYProgress, [0.02, 0.23], [0, 1]);
  const pauseDraw = useTransform(scrollYProgress, [0.34, 0.55], [0, 1]);
  const wonderDraw = useTransform(scrollYProgress, [0.65, 0.87], [0, 1]);
  const codingY = useTransform(scrollYProgress, [0, 0.35], [28, -14]);
  const pauseY = useTransform(scrollYProgress, [0.31, 0.68], [28, -16]);
  const wonderY = useTransform(scrollYProgress, [0.63, 1], [28, -8]);
  const thoughtY = useTransform(scrollYProgress, [0.68, 1], [34, -18]);

  const firstOpacity = reduceMotion ? 0 : codingOpacity;
  const secondOpacity = reduceMotion ? 0 : pauseOpacity;
  const thirdOpacity = reduceMotion ? 1 : wonderOpacity;
  const firstDraw = reduceMotion ? 1 : codingDraw;
  const secondDraw = reduceMotion ? 1 : pauseDraw;
  const thirdDraw = reduceMotion ? 1 : wonderDraw;

  return (
    <section
      ref={sectionRef}
      className={`reflection-story ${reduceMotion ? "is-reduced" : ""}`}
      aria-labelledby="reflection-story-title"
    >
      <div className="reflection-story__stage">
        <div className="reflection-story__paper" aria-hidden="true" />

        <svg
          className="reflection-story__doodle"
          viewBox="0 0 1440 820"
          role="img"
          aria-label="A hand-drawn developer moves from coding at a desk to wondering about travel, stories, music, and life."
        >
          <motion.g style={{ opacity: firstOpacity }}>
            <motion.path
              className="doodle-line doodle-line--soft"
              d="M116 616 C358 606 612 622 842 612 C1032 604 1188 614 1320 608"
              style={{ pathLength: firstDraw }}
            />
            <motion.path
              className="doodle-line"
              d="M198 616 L176 764 M1178 612 L1206 764"
              style={{ pathLength: firstDraw }}
            />
            <motion.path
              className="doodle-line doodle-line--accent"
              d="M365 574 L420 362 L675 362 L728 574 Z"
              style={{ pathLength: firstDraw }}
            />
            <motion.path
              className="doodle-line"
              d="M405 535 C492 546 590 542 684 533"
              style={{ pathLength: firstDraw }}
            />
            <motion.path
              className="doodle-line doodle-line--accent"
              d="M472 418 l82 0 m-72 32 l128 0 m-140 34 l96 0"
              style={{ pathLength: firstDraw }}
            />
            <motion.path
              className="doodle-line"
              d="M962 270 C1006 238 1062 260 1075 306 C1088 352 1060 389 1016 391 C969 391 940 355 944 315 C946 294 952 282 962 270 Z"
              style={{ pathLength: firstDraw }}
            />
            <motion.path
              className="doodle-line doodle-line--hair"
              d="M950 298 C960 253 1010 232 1058 257 C1040 245 1012 246 994 263 C976 251 949 272 950 298 Z"
              style={{ pathLength: firstDraw }}
            />
            <motion.path
              className="doodle-line"
              d="M984 390 C935 407 900 458 890 545 L875 611 M1032 391 C1076 430 1094 493 1098 611"
              style={{ pathLength: firstDraw }}
            />
            <motion.path
              className="doodle-line"
              d="M953 421 C888 451 829 492 758 527 C706 552 662 561 618 553"
              style={{ pathLength: firstDraw }}
            />
            <motion.path
              className="doodle-line"
              d="M1038 429 C978 467 914 516 848 550 C799 574 744 578 700 565"
              style={{ pathLength: firstDraw }}
            />
            <motion.g
              className="doodle-hands"
              animate={{ y: [0, -3, 0] }}
              transition={{ duration: 0.42, repeat: Infinity, ease: "easeInOut" }}
            >
              <path className="doodle-line" d="M610 552 q28 -12 52 2" />
              <path className="doodle-line" d="M692 565 q28 -10 54 4" />
            </motion.g>
            <motion.path
              className="doodle-line doodle-line--soft"
              d="M865 609 C838 648 823 688 820 744 M1100 610 C1126 655 1132 700 1136 744"
              style={{ pathLength: firstDraw }}
            />
          </motion.g>

          <motion.g style={{ opacity: secondOpacity }}>
            <motion.path
              className="doodle-line doodle-line--soft"
              d="M110 616 C390 607 654 620 938 612 C1100 607 1238 613 1322 608"
              style={{ pathLength: secondDraw }}
            />
            <motion.path
              className="doodle-line doodle-line--accent"
              d="M260 574 L318 366 L572 366 L622 574 Z"
              style={{ pathLength: secondDraw }}
            />
            <motion.path
              className="doodle-line doodle-line--soft"
              d="M328 520 C407 529 492 528 566 519"
              style={{ pathLength: secondDraw }}
            />
            <motion.path
              className="doodle-line doodle-line--accent"
              d="M370 426 l108 0 m-92 34 l132 0 m-144 34 l74 0"
              style={{ pathLength: secondDraw }}
            />
            <motion.path
              className="doodle-line"
              d="M820 262 C859 230 913 245 936 285 C959 327 939 374 898 388 C856 402 814 376 806 337 C800 308 806 280 820 262 Z"
              style={{ pathLength: secondDraw }}
            />
            <motion.path
              className="doodle-line doodle-line--hair"
              d="M808 300 C816 254 858 228 910 246 C930 253 941 267 947 284 C925 260 900 257 876 270 C852 253 822 269 808 300 Z"
              style={{ pathLength: secondDraw }}
            />
            <motion.path
              className="doodle-line"
              d="M850 390 C803 428 788 487 784 611 M909 389 C951 430 970 489 976 611"
              style={{ pathLength: secondDraw }}
            />
            <motion.path
              className="doodle-line"
              d="M852 420 C824 449 805 476 795 502 C783 532 756 551 724 557"
              style={{ pathLength: secondDraw }}
            />
            <motion.path
              className="doodle-line"
              d="M910 417 C923 443 925 470 914 493 C902 516 889 532 884 553"
              style={{ pathLength: secondDraw }}
            />
            <motion.path
              className="doodle-line doodle-line--accent"
              d="M884 551 C872 534 873 519 884 505 C895 492 902 473 901 451"
              style={{ pathLength: secondDraw }}
            />
            <motion.path
              className="doodle-line doodle-line--soft"
              d="M1045 276 C1086 246 1130 253 1152 288 C1170 318 1162 349 1135 368"
              style={{ pathLength: secondDraw }}
            />
            <motion.path
              className="doodle-line doodle-line--soft"
              d="M1074 224 q23 -34 48 0 M1033 190 q14 -30 32 -4 M1164 198 q18 -30 38 -4"
              style={{ pathLength: secondDraw }}
            />
          </motion.g>

          <motion.g style={{ opacity: thirdOpacity }}>
            <motion.path
              className="doodle-line doodle-line--soft"
              d="M114 620 C384 607 674 624 970 614 C1136 608 1244 618 1320 610"
              style={{ pathLength: thirdDraw }}
            />
            <motion.path
              className="doodle-line doodle-line--accent"
              d="M242 578 L296 388 L524 388 L574 578 Z"
              style={{ pathLength: thirdDraw }}
            />
            <motion.path
              className="doodle-line doodle-line--soft"
              d="M306 532 C376 541 455 539 518 529"
              style={{ pathLength: thirdDraw }}
            />
            <motion.path
              className="doodle-line"
              d="M902 234 C929 194 982 187 1018 218 C1052 246 1053 296 1023 327 C992 360 942 354 914 324 C890 297 884 263 902 234 Z"
              style={{ pathLength: thirdDraw }}
            />
            <motion.path
              className="doodle-line doodle-line--hair"
              d="M901 253 C908 209 954 178 1000 198 C1020 206 1034 219 1040 239 C1016 215 990 214 966 228 C944 211 916 226 901 253 Z"
              style={{ pathLength: thirdDraw }}
            />
            <motion.path
              className="doodle-line"
              d="M940 343 C893 382 867 437 861 508 M1001 342 C1035 382 1056 436 1064 500"
              style={{ pathLength: thirdDraw }}
            />
            <motion.path
              className="doodle-line"
              d="M890 424 C847 457 806 500 758 546 M1027 414 C1070 449 1102 494 1118 548"
              style={{ pathLength: thirdDraw }}
            />
            <motion.path
              className="doodle-line doodle-line--soft"
              d="M860 508 C811 537 790 575 796 622 C804 681 834 723 858 752 M1063 500 C1102 532 1121 572 1115 620 C1108 672 1083 714 1062 749"
              style={{ pathLength: thirdDraw }}
            />
            <motion.path
              className="doodle-line"
              d="M790 584 C841 572 917 574 989 585 C1041 592 1089 589 1134 575"
              style={{ pathLength: thirdDraw }}
            />
            <motion.path
              className="doodle-line doodle-line--accent"
              d="M796 584 C774 608 768 648 779 682 M1132 576 C1155 602 1162 642 1150 680"
              style={{ pathLength: thirdDraw }}
            />

            <motion.path
              className="doodle-line doodle-line--cloud"
              d="M488 254 C447 219 460 163 508 153 C518 109 568 90 606 116 C636 73 707 79 729 128 C778 112 824 142 826 187 C873 197 886 251 852 278 C811 311 539 302 488 254 Z"
              style={{ pathLength: thirdDraw }}
            />
            <motion.circle
              className="doodle-thought-dot"
              cx="868"
              cy="292"
              r="7"
              style={{ pathLength: thirdDraw }}
            />
            <motion.circle
              className="doodle-thought-dot"
              cx="889"
              cy="316"
              r="4"
              style={{ pathLength: thirdDraw }}
            />

            <motion.g
              className="doodle-dream doodle-dream--travel"
              animate={
                reduceMotion
                  ? undefined
                  : { y: [0, -7, 0], opacity: [0.55, 1, 0.55] }
              }
              transition={{ duration: 5.4, repeat: Infinity, ease: "easeInOut" }}
            >
              <motion.path
                className="doodle-line doodle-line--accent"
                d="M505 248 L548 184 L580 218 L613 164 L650 248"
                style={{ pathLength: thirdDraw }}
              />
              <motion.path
                className="doodle-line"
                d="M505 248 C540 238 569 240 592 249 C611 256 631 255 650 247"
                style={{ pathLength: thirdDraw }}
              />
              <motion.path
                className="doodle-line doodle-line--route"
                d="M526 250 C539 232 548 222 559 224 C572 227 568 239 581 240 C592 241 598 228 610 224"
                style={{ pathLength: thirdDraw }}
              />
            </motion.g>

            <motion.g
              className="doodle-dream doodle-dream--anime"
              animate={
                reduceMotion
                  ? undefined
                  : {
                      x: [0, 3, -2, 0],
                      opacity: [0.5, 1, 0.72, 0.5],
                    }
              }
              transition={{
                duration: 3.2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.7,
              }}
            >
              <motion.path
                className="doodle-line doodle-line--accent"
                d="M668 207 C688 187 719 185 743 205 C719 226 689 227 668 207 Z"
                style={{ pathLength: thirdDraw }}
              />
              <motion.path
                className="doodle-line"
                d="M699 196 C714 193 725 201 724 211 C722 222 708 225 698 218 C690 212 691 202 699 196 Z"
                style={{ pathLength: thirdDraw }}
              />
              <motion.path
                className="doodle-line doodle-line--soft"
                d="M658 190 l-26 -20 M655 205 l-33 0 M659 220 l-27 18 M750 190 l27 -21 M752 205 l34 0 M749 220 l28 19"
                style={{ pathLength: thirdDraw }}
              />
            </motion.g>

            <motion.g
              className="doodle-dream doodle-dream--music"
              animate={
                reduceMotion
                  ? undefined
                  : {
                      scale: [1, 1.07, 1],
                      y: [0, -4, 0],
                      opacity: [0.5, 1, 0.5],
                    }
              }
              transition={{
                duration: 2.6,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1.3,
              }}
            >
              <motion.path
                className="doodle-line"
                d="M775 193 q25 -43 50 0 M775 193 v31 M825 193 v31 M775 214 q25 21 50 0"
                style={{ pathLength: thirdDraw }}
              />
              <motion.path
                className="doodle-line doodle-line--accent"
                d="M766 250 q8 -18 16 0 q8 18 16 0 q8 -18 16 0 q8 18 16 0"
                style={{ pathLength: thirdDraw }}
              />
            </motion.g>
          </motion.g>
        </svg>

        <motion.div
          className="reflection-story__copy reflection-story__copy--coding"
          style={{ opacity: firstOpacity, y: codingY }}
        >
          <h2 id="reflection-story-title">I learned to make ideas real.</h2>
          <p>Late nights, small wins, and one more problem worth solving.</p>
        </motion.div>

        <motion.div
          className="reflection-story__copy reflection-story__copy--pause"
          style={{ opacity: secondOpacity, y: pauseY }}
        >
          <h2>Then I paused between builds.</h2>
          <p>Curiosity started looking past the edge of the screen.</p>
        </motion.div>

        <motion.div
          className="reflection-story__copy reflection-story__copy--wonder"
          style={{ opacity: thirdOpacity, y: wonderY }}
        >
          <h2>My thoughts wandered beyond code.</h2>
          <p>Toward travel, anime, music, and the rest of life waiting below.</p>
        </motion.div>

        <motion.div
          className="reflection-story__thoughts"
          style={{ opacity: thirdOpacity, y: reduceMotion ? 0 : thoughtY }}
          aria-hidden="true"
        >
          <span>Where should I travel next?</span>
          <span>Which story will stay with me?</span>
          <span>What song belongs to this moment?</span>
        </motion.div>
      </div>
    </section>
  );
}
