import { useRef } from "react";
import CourseCard from "./CourseCard";

const tabs = ["Popular", "ASL", "FSL"];

const arrowStyle =
  "absolute top-1/2 z-10 hidden size-11 -translate-y-1/2 cursor-pointer rounded-full bg-jelly-navy font-bold text-white shadow-lg transition hover:scale-110 md:block";

function CourseTabs({ courses, activeTab, isSearching, onTabChange, onOpenCourse }) {
  const row = useRef(null);

  function slide(distance) {
    row.current.scrollBy({ left: distance, behavior: "smooth" });
  }

  return (
    <section className="relative pt-6 pl-4 md:pl-12">
      <h2 className="text-lg font-bold md:text-3xl">
        {isSearching ? `Results (${courses.length})` : "Our Courses"}
      </h2>

      <div className="relative z-10 mt-2 flex font-bold md:mt-4 md:text-2xl">
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => onTabChange(tab)}
            className={`cursor-pointer rounded-t-[20px] px-4 py-2 md:-mb-0.5 md:border-2 md:border-b-0 md:px-12 md:py-3 ${
              tab === activeTab && !isSearching
                ? "bg-jelly-pale md:border-jelly-navy md:bg-white"
                : "border-transparent hover:text-jelly-navy"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="relative rounded-bl-[20px] bg-jelly-pale md:border-2 md:border-r-0 md:border-jelly-navy md:bg-white">
        <button
          type="button"
          aria-label="Slide left"
          onClick={() => slide(-490)}
          className={`${arrowStyle} -left-5`}
        >
          &lt;
        </button>
        <button
          type="button"
          aria-label="Slide right"
          onClick={() => slide(490)}
          className={`${arrowStyle} right-4`}
        >
          &gt;
        </button>

        <div
          key={activeTab}
          ref={row}
          className="flex min-h-52 animate-text-in gap-4 overflow-x-auto p-6 [scrollbar-width:none] md:min-h-75 md:gap-7 md:p-9 lg:min-h-88"
        >
          {courses.map((course) => (
            <div key={course.id} className="w-68 shrink-0 md:w-96 lg:w-116">
              <CourseCard
                title={course.title}
                type={course.type}
                duration={course.duration}
                author={course.author}
                image={course.image}
                onOpen={() => onOpenCourse(course.id)}
              />
            </div>
          ))}
          {courses.length === 0 && (
            <p>No courses found. Try "ASL" or "alphabet".</p>
          )}
        </div>
      </div>
    </section>
  );
}

export default CourseTabs;
