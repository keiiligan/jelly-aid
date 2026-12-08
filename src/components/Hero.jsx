import { useState } from "react";
import CourseCard from "./CourseCard";

function Hero({ courses, onOpenCourse }) {
  const [active, setActive] = useState(0);
  const [previous, setPrevious] = useState(0);

  const course = courses[active];
  const upcoming = [...courses.slice(active + 1), ...courses.slice(0, active)];

  function goTo(index) {
    setPrevious(active);
    setActive(index);
  }

  function showNext() {
    goTo((active + 1) % courses.length);
  }

  function showPrevious() {
    goTo((active - 1 + courses.length) % courses.length);
  }

  return (
    <section className="relative hidden h-144 overflow-hidden bg-black text-white shadow-lg [--card-w:256px] [--card-x:344px] md:block lg:[--card-w:356px] lg:[--card-x:512px]">
      <img
        src={courses[previous].image}
        alt=""
        className="absolute size-full object-cover"
      />
      <img
        key={course.id}
        src={course.image}
        alt=""
        className="absolute bottom-0 left-0 size-full animate-grow object-cover"
      />
      <div className="absolute inset-0 bg-linear-to-r from-black/70 to-black/10" />

      <div
        key={course.title}
        className="absolute bottom-32 left-6 w-72 lg:left-12 lg:w-104"
      >
        <p
          className="animate-text-in lg:text-2xl"
          style={{ animationDelay: "0.6s" }}
        >
          {course.type} | {course.duration}
        </p>
        <h1
          className="mt-3 animate-text-in text-4xl font-bold text-shadow-lg lg:text-[56px] lg:leading-none"
          style={{ animationDelay: "0.8s" }}
        >
          {course.title}
        </h1>
        <p
          className="mt-3 animate-text-in lg:text-xl"
          style={{ animationDelay: "1s" }}
        >
          Published by: {course.author}
        </p>
        <button
          type="button"
          onClick={() => onOpenCourse(course.id)}
          className="mt-4 animate-text-in cursor-pointer bg-white px-6 py-2 text-sm font-bold tracking-widest text-jelly-navy transition hover:bg-jelly-navy hover:text-white"
          style={{ animationDelay: "1.2s" }}
        >
          SEE MORE
        </button>
      </div>

      <div className="absolute bottom-18 left-6 flex gap-3 lg:left-12">
        <button
          type="button"
          aria-label="Previous course"
          onClick={showPrevious}
          className="size-10 cursor-pointer rounded-full bg-white/40 font-bold transition hover:bg-jelly-indigo"
        >
          &lt;
        </button>
        <button
          type="button"
          aria-label="Next course"
          onClick={showNext}
          className="size-10 cursor-pointer rounded-full bg-white/40 font-bold transition hover:bg-jelly-indigo"
        >
          &gt;
        </button>
      </div>

      <div className="absolute right-0 bottom-14 left-(--card-x) overflow-hidden pb-4">
        <h2 className="text-2xl font-bold text-shadow-lg lg:text-4xl">
          Recommended
        </h2>
        <div key={active} className="flex animate-slide-left gap-5 pt-3">
          {upcoming.map((item) => (
            <div key={item.id} className="w-(--card-w) shrink-0">
              <CourseCard
                title={item.title}
                type={item.type}
                duration={item.duration}
                author={item.author}
                image={item.image}
                onOpen={() => onOpenCourse(item.id)}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Hero;
