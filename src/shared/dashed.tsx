// DashedLine.tsx
const DashedLine = ({ children }: { children: React.ReactNode }) => {
    return (
        <div className="relative w-full">
            <svg
                className="absolute top-0 left-0 w-full h-[10px]"
                xmlns="http://www.w3.org/2000/svg"
            >
                <line
                    x1="0"
                    y1="5"
                    x2="100%"
                    y2="5"
                    stroke="#D0CCC7"
                    strokeWidth="0.5"
                    strokeDasharray="6 6"
                    strokeLinecap="round"
                />
            </svg>

            <div className="relative z-10">{children}</div>

            <svg
                className="absolute bottom-0 left-0 w-full h-[10px]"
                xmlns="http://www.w3.org/2000/svg"
            >
                <line
                    x1="0"
                    y1="5"
                    x2="100%"
                    y2="5"
                    stroke="#D0CCC7"
                    strokeWidth="0.5"
                    strokeDasharray="6 6"
                    strokeLinecap="round"
                />
            </svg>
        </div>
    );
};

export default DashedLine;
