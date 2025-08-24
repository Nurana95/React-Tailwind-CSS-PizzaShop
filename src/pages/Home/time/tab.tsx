export default function Waves() {
  return (
    <div className="relative w-full h-[200px] overflow-hidden">
      {/* Оранжевая линия */}
      <svg
        className="absolute top-0 left-0 w-full h-full"
        viewBox="0 0 500 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M0 100 C150 0, 350 200, 500 100"
          stroke="#FBBF24" /* tailwind amber-400 */
          strokeWidth="1.5"
          fill="transparent"
        />
      </svg>

      {/* Фиолетовая линия */}
      <svg
        className="absolute top-0 left-0 w-full h-full"
        viewBox="0 0 500 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M0 120 C150 220, 350 20, 500 120"
          stroke="#C4B5FD" /* tailwind violet-300 */
          strokeWidth="1.5"
          fill="transparent"
        />
      </svg>

      {/* Голубая линия */}
      <svg
        className="absolute top-0 left-0 w-full h-full"
        viewBox="0 0 500 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M0 140 C150 60, 350 240, 500 140"
          stroke="#93C5FD" /* tailwind blue-300 */
          strokeWidth="1.5"
          fill="transparent"
        />
      </svg>
    </div>
  );
}
