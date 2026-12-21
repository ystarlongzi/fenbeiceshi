import styles from "./index.module.css";

export const gooseIcon = (
  <span className={styles.icon} aria-hidden="true" translate="no">
    <svg viewBox="0 0 64 54" width="56" height="47" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="alipay-packet-paper" x1="0" y1="0" x2="0.3" y2="1">
          <stop stopColor="#ff6440" />
          <stop offset="1" stopColor="#e61c25" />
        </linearGradient>
      </defs>
      <path className={styles.spark} fill="#ffb02d" d="M8 8q1 6 6 7-5 1-6 7-1-6-6-7 5-1 6-7Z" />
      <path className={styles.spark} fill="#ffb02d" d="M55 1q1 5 5 6-4 1-5 6-1-5-5-6 4-1 5-6Z" />
      <path
        stroke="#f98232"
        strokeWidth="2.4"
        strokeLinecap="round"
        d="m58 18 4-4m-4 15 5-1M8 34l-5-2"
      />
      <g stroke="#33201b" strokeWidth="2.3" strokeLinejoin="round">
        <rect x="12" y="23" width="40" height="29" rx="5" fill="#bc1e1a" />
        <g className={styles.goose}>
          <path fill="#fff" d="M21 40q0-13 7-16c-7-3-8-12-3-17 7-7 19-3 19 8 0 6-3 9 1 25Z" />
          <path fill="#ff9f11" d="M25 12c-2-1-4 0-5 3-1 2-5 1-5 4 0 4 11 4 14 0 2-3-1-3-2-5Z" />
          <circle className={styles.eye} cx="33" cy="12.5" r="1.8" fill="#241b18" stroke="none" />
          <ellipse cx="37" cy="17" rx="3" ry="1.8" fill="#ffaf9e" stroke="none" />
        </g>
        <path
          fill="url(#alipay-packet-paper)"
          d="M12 27q20 16 40 0v20a5 5 0 0 1-5 5H17a5 5 0 0 1-5-5Z"
        />
        <path fill="none" stroke="#ffcb66" strokeWidth="1.6" d="M14 31q18 13 36 0" />
        <path fill="#fff" d="M16 31c-1-7 6-10 9-6 3 5-8 10-9 6Z" />
        <path
          className={styles.wing}
          fill="#fff"
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
          d="M48 31c1-7-6-10-9-6-3 5 8 10 9 6Z"
        />
      </g>
      <circle cx="32" cy="39" r="7.7" fill="#ffcf50" stroke="#fff1a3" strokeWidth="1.6" />
      <path
        d="m28.8 35.3 3.2 4 3.2-4M29 39.3h6m-6 2.5h6m-3-2.5v5"
        fill="none"
        stroke="#ba3717"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  </span>
);
