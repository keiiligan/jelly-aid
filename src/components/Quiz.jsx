import { useState } from "react";

function Quiz({ level, questions, onFinish, onExit }) {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState(null);

  const item = questions[current];
  const isDone = current === questions.length;
  const percent = Math.round((score / questions.length) * 100);
  const answered = picked ? current + 1 : current;

  function pickAnswer(option) {
    setPicked(option);
    if (option === item.answer) setScore(score + 1);
  }

  function showNext() {
    if (current + 1 === questions.length) onFinish(score);
    setCurrent(current + 1);
    setPicked(null);
  }

  function tryAgain() {
    setCurrent(0);
    setScore(0);
    setPicked(null);
  }

  function optionColor(option) {
    if (!picked)
      return "border-jelly-light text-jelly-navy hover:bg-jelly-pale";
    if (option === item.answer)
      return "border-green-600 bg-green-600 text-white";
    if (option === picked) return "border-red-600 bg-red-600 text-white";
    return "border-jelly-light text-gray-400";
  }

  return (
    <div className="flex min-h-screen flex-col bg-[url(/pictures/ocean.jpg)] bg-cover bg-bottom">
      <header className="flex h-20 items-center gap-4 bg-jelly-light px-5 text-2xl font-bold text-white shadow-md md:px-12">
        <button
          type="button"
          aria-label="Exit quiz"
          onClick={onExit}
          className="cursor-pointer text-3xl"
        >
          ✕
        </button>
        <div className="mx-auto h-4 w-full max-w-2xl overflow-hidden rounded-full bg-white">
          <div
            className="h-full rounded-full bg-green-500 transition-all duration-500"
            style={{ width: `${(answered / questions.length) * 100}%` }}
          />
        </div>
        <img src="/pictures/starfish.png" alt="Score" className="w-10" />
        {score}
      </header>

      <main className="flex flex-1 items-center justify-center p-5">
        {isDone ? (
          <section className="w-full max-w-md animate-text-in rounded-xl bg-white p-8 text-center shadow-xl">
            <h1 className="text-3xl font-bold text-jelly-navy">Quiz Result</h1>
            <div
              className="mx-auto my-6 flex size-36 items-center justify-center rounded-full"
              style={{
                background: `conic-gradient(var(--color-jelly-blue) ${percent}%, var(--color-jelly-pale) 0)`,
              }}
            >
              <span className="flex size-28 items-center justify-center rounded-full bg-jelly-navy text-3xl font-bold text-white">
                {percent}%
              </span>
            </div>
            <p className="font-bold">
              Your score: {score} out of {questions.length}.{" "}
              {percent >= 80 ? "You passed!" : "Try again!"}
            </p>
            <div className="mt-6 flex justify-center gap-3 font-bold">
              <button
                type="button"
                onClick={tryAgain}
                className="cursor-pointer rounded-md bg-jelly-navy px-5 py-2 text-white transition hover:bg-jelly-blue"
              >
                Try Again
              </button>
              <button
                type="button"
                onClick={onExit}
                className="cursor-pointer rounded-md border-2 border-jelly-blue px-5 py-2 text-jelly-navy transition hover:bg-jelly-pale"
              >
                Challenges
              </button>
            </div>
          </section>
        ) : (
          <section
            key={item.id}
            className="w-full max-w-4xl animate-text-in rounded-xl border border-jelly-blue bg-white p-4 shadow-xl"
          >
            <div className="rounded-xl border border-jelly-blue p-5">
              <p className="text-sm text-jelly-navy">Level {level}</p>
              <h1 className="text-xl font-bold md:text-2xl">{item.question}</h1>
              {item.image && (
                <img
                  src={item.image}
                  alt="Five hand signs to translate"
                  className="mx-auto my-5 border border-gray-400"
                />
              )}
            </div>

            <p className="my-4 px-5 text-sm text-gray-600">
              Choose the correct answer
            </p>
            <div className="mx-auto grid max-w-2xl gap-4 sm:grid-cols-2">
              {item.options.map((option) => (
                <button
                  key={option}
                  type="button"
                  disabled={picked !== null}
                  onClick={() => pickAnswer(option)}
                  className={`min-h-14 cursor-pointer rounded-md border-2 px-4 py-2 font-bold shadow-md transition ${optionColor(option)}`}
                >
                  {option}
                </button>
              ))}
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-gray-300 px-5 pt-4 font-bold">
              <p>
                {current + 1} of {questions.length} Questions
              </p>
              <button
                type="button"
                disabled={picked === null}
                onClick={showNext}
                className="cursor-pointer rounded-md bg-jelly-navy px-7 py-2 text-white transition hover:bg-jelly-blue disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

export default Quiz;
