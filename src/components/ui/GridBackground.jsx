export default function GridBackground() {
    return (
        <div
            className="absolute inset-0 pointer-events-none z-0"
            style={{
                backgroundImage: `
                    linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)
                `,
                backgroundSize: "54px 54px",

                maskImage: `
                    linear-gradient(
                        to bottom,
                        transparent 0%,
                        black 8%,
                        black 55%,
                        rgba(0,0,0,0.7) 70%,
                        transparent 100%
                    )
                `,

                WebkitMaskImage: `
                    linear-gradient(
                        to bottom,
                        transparent 0%,
                        black 8%,
                        black 55%,
                        rgba(0,0,0,0.7) 70%,
                        transparent 100%
                    )
                `,
            }}
        />
    )
}