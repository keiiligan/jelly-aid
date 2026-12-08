function CourseDetails({ course, done, percent, onToggleLesson, onNavigate }) {
  const nextLesson = course.lessons.find((lesson) => !done.includes(lesson.name));

  return (
    <main className="min-h-screen animate-text-in bg-[#f4f8fd] pb-30 md:pb-12">
      <section className="relative h-80 text-white md:h-120">
        <img src={course.image} alt="" className="size-full object-cover" />
        <div className="absolute inset-0 bg-linear-to-t from-black/70 to-black/10" />
        <button
          type="button"
          onClick={() => onNavigate("home")}
          className="absolute top-5 left-5 cursor-pointer font-logo text-2xl text-shadow-lg md:top-20 md:left-12"
        >
          &lt;&lt; Back
        </button>
        <div className="absolute inset-x-5 bottom-5 md:inset-x-12">
          <p className="w-fit rounded-full bg-white px-4 py-1 text-sm font-bold text-jelly-indigo uppercase">
            {course.type}
          </p>
          <h1 className="mt-3 text-3xl font-bold text-shadow-lg md:text-5xl">
            {course.title}
          </h1>
        </div>
      </section>

      <div className="flex items-center gap-4 bg-jelly-navy px-5 py-5 font-bold text-white md:px-12 md:text-lg">
        <p>Progress</p>
        <p>{percent}%</p>
        <div className="h-3 flex-1 overflow-hidden rounded-full bg-jelly-pale">
          <div
            className="h-full rounded-full bg-green-500 transition-all duration-500"
            style={{ width: `${percent}%` }}
          />
        </div>
        <p>{course.duration}</p>
      </div>

      <div className="mx-auto max-w-6xl space-y-8 px-5 pt-8 md:px-12">
        <section className="flex flex-wrap items-center justify-between gap-5">
          <div className="flex items-center gap-3">
            <span className="flex size-12 items-center justify-center rounded-full bg-jelly-blue text-xl font-bold text-white">
              {course.author[0]}
            </span>
            <p>
              <span className="block text-sm text-gray-600">Course Publisher</span>
              <span className="font-bold">{course.author}</span>
            </p>
          </div>
          <button
            type="button"
            disabled={!nextLesson}
            onClick={() => onToggleLesson(nextLesson.name)}
            className="cursor-pointer rounded-md bg-jelly-indigo px-8 py-3 font-bold text-white transition hover:bg-jelly-blue disabled:bg-green-600"
          >
            {percent === 0 && "Start Course"}
            {percent > 0 && percent < 100 && "Continue Course"}
            {percent === 100 && "Completed!"}
          </button>
        </section>

        <section>
          <h2 className="text-xl font-bold text-jelly-navy">
            About this learning course
          </h2>
          <p className="mt-2 leading-relaxed">{course.about}</p>
        </section>

        <div className="grid gap-5 md:grid-cols-2">
          <section className="rounded-[20px] bg-white p-5 shadow-md">
            <h2 className="text-xl font-bold text-jelly-navy">
              What you'll learn
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              {course.learn.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section className="rounded-[20px] bg-white p-5 shadow-md">
            <h2 className="text-xl font-bold text-jelly-navy">Lessons</h2>
            {course.lessons.map((lesson) => (
              <label
                key={lesson.name}
                className="mt-3 flex cursor-pointer items-center gap-3"
              >
                <input
                  type="checkbox"
                  checked={done.includes(lesson.name)}
                  onChange={() => onToggleLesson(lesson.name)}
                  className="size-5 accent-green-600"
                />
                <span className="flex-1">{lesson.name}</span>
                <span className="text-sm text-gray-600">{lesson.time}</span>
              </label>
            ))}
          </section>
        </div>

        <button
          type="button"
          onClick={() => onNavigate("challenges")}
          className="cursor-pointer rounded-full border-2 border-jelly-navy px-6 py-2 font-bold text-jelly-navy transition hover:bg-jelly-pale"
        >
          Test yourself in Challenges
        </button>
      </div>
    </main>
  );
}

export default CourseDetails;
