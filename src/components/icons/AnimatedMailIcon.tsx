export const AnimatedMailIcon = ({className = ""}: {className?: string}) => (
    <svg
        className={`icon-motion-mail ${className}`}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
    >
        <g className="mail-closed">
            <rect x="2" y="6" width="20" height="14" rx="2" />
            <path d="m3 8 9 6 9-6" />
        </g>
        <g className="mail-open">
            <path d="m2 10 9-7a1.6 1.6 0 0 1 2 0l9 7" />
            <path className="mail-letter" d="M8 13V8h8v5" />
            <path d="m2 10 10 6 10-6v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z" />
        </g>
    </svg>
);
