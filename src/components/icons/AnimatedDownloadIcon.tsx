export const AnimatedDownloadIcon = ({className = ""}: {className?: string}) => (
    <svg
        className={`icon-motion-download ${className}`}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
    >
        <svg width="24" height="16" viewBox="0 0 24 16" overflow="hidden">
            <path className="download-arrow" d="M12 3v12m-5-5 5 5 5-5" />
        </svg>
        <path d="M3 15v4a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-4" />
    </svg>
);
