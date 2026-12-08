import { useState } from "react";

const levels = [
  { number: 1, position: "top-[74%] left-[75%] md:top-[76%] md:left-[78%]" },
  { number: 2, position: "top-[74%] left-[35%] md:top-[77%] md:left-[41%]" },
  { number: 3, position: "top-[58%] left-[55%] md:top-[57%] md:left-[21%]" },
  { number: 4, position: "top-[42%] left-[69%] md:top-[57%] md:left-[57%]" },
  { number: 5, position: "top-[34%] left-[32%] md:top-[36%] md:left-[80%]" },
  { number: 6, position: "top-[19%] left-[55%] md:top-[24%] md:left-[38%]" },
];

function Challenges({ unlocked, onStart }) {
  const [selected, setSelected] = useState(null);
  const isLocked = selected > unlocked;

  return (
    <main className="relative h-screen min-h-150 overflow-hidden bg-[url(/pictures/ocean.jpg)] bg-cover bg-bottom">
      <h1 className="absolute inset-x-0 top-0 z-10 bg-jelly-light px-5 py-5 text-2xl font-bold text-white shadow-md md:hidden">
        CHALLENGES
      </h1>

      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute size-full fill-none stroke-jelly-navy stroke-[4px] md:hidden"
      >
        <path
          vectorEffect="non-scaling-stroke"
          d="M75 74 H16 Q4 74 4 66 Q4 58 16 58 H86 Q97 58 97 50 Q97 42 88 42 H10 Q4 42 4 38 Q4 34 10 34 H78 Q87 34 87 26 Q87 19 78 19 H22 Q10 19 10 5"
        />
      </svg>

      {levels.map((level) => (
        <button
          key={level.number}
          type="button"
          aria-label={`Level ${level.number}`}
          onClick={() => setSelected(level.number)}
          className={`absolute size-20 -translate-1/2 cursor-pointer rounded-full bg-[#7c8dc1] text-3xl font-bold text-white shadow-lg transition duration-300 hover:scale-110 hover:ring-4 hover:ring-amber-200 md:size-33 md:text-5xl ${level.position} ${
            level.number === unlocked ? "ring-4 ring-amber-200" : ""
          }`}
        >
          {level.number}
          {level.number === unlocked && (
            <img
              src="/pictures/starfish.png"
              alt=""
              className="absolute -top-5 left-1/2 w-12 -translate-x-1/2 md:-top-8 md:w-20"
            />
          )}
        </button>
      ))}

      {selected && (
        <div className="fixed inset-0 z-30 flex items-center justify-center bg-white/10 p-6 backdrop-blur-md">
          <div className="w-full max-w-md animate-text-in rounded-xl bg-white p-7 shadow-xl">
            <h2 className="text-3xl font-bold text-jelly-navy">
              {isLocked ? "LOCKED!!" : "Quiz Guide"}
            </h2>

            {isLocked ? (
              <p className="mt-3">
                Complete the previous levels to unlock level {selected}.
              </p>
            ) : (
              <ol className="mt-3 list-decimal space-y-1 pl-5">
                <li>Choose the best answer to each question.</li>
                <li>Score 80% or more to unlock the next level.</li>
                <li>You can retry any level you've failed.</li>
                <li>Learn and have fun!</li>
              </ol>
            )}

            <div className="mt-6 flex justify-between border-t border-gray-300 pt-5 font-bold">
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="cursor-pointer rounded-md border-2 border-jelly-blue px-5 py-2 text-jelly-navy transition hover:bg-jelly-pale"
              >
                Exit Quiz
              </button>
              {!isLocked && (
                <button
                  type="button"
                  onClick={() => onStart(selected)}
                  className="cursor-pointer rounded-md bg-jelly-navy px-5 py-2 text-white transition hover:bg-jelly-blue"
                >
                  Continue
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default Challenges;
