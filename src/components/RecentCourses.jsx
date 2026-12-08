const sideCard =
  "h-39 w-36 shrink-0 cursor-pointer overflow-hidden rounded-[20px] border border-jelly-light shadow-lg";

function RecentCourses({ courses, percent, onOpenCourse }) {
  const [left, main, right] = courses;

  return (
    <section className="relative overflow-hidden pt-5 pb-3 md:hidden">
      <h2 className="px-5 text-lg font-bold">Recents</h2>

      <div className="mt-3 flex items-center justify-center gap-5 pb-4">
        <button
          type="button"
          aria-label={`Open ${left.title}`}
          onClick={() => onOpenCourse(left.id)}
          className={`${sideCard} -rotate-7`}
        >
          <img src={left.image} alt="" className="size-full object-cover" />
        </button>

        <article className="relative h-39 w-68 shrink-0 overflow-hidden rounded-[20px] border border-jelly-light shadow-lg">
          <img src={main.image} alt="" className="size-full object-cover" />
          <div className="absolute inset-x-0 bottom-0 text-white">
            <p className="ml-auto w-fit rounded-t-md bg-jelly-navy/75 px-2 py-0.5 text-[11px] font-bold">
              {main.duration}
            </p>
            <div className="bg-jelly-navy/75 px-3 py-1.5">
              <p className="text-[10px]">{main.type}</p>
              <h3 className="truncate text-sm font-bold">{main.title}</h3>
              <div className="flex items-center gap-2">
                <div className="h-1.5 flex-1 bg-white">
                  <div
                    className="h-full bg-green-500"
                    style={{ width: `${percent}%` }}
                  />
                </div>
                <p className="text-[10px] font-bold">{percent}% done</p>
              </div>
            </div>
          </div>
          <button
            type="button"
            aria-label={`Open ${main.title}`}
            onClick={() => onOpenCourse(main.id)}
            className="absolute inset-0 size-full cursor-pointer"
          />
        </article>

        <button
          type="button"
          aria-label={`Open ${right.title}`}
          onClick={() => onOpenCourse(right.id)}
          className={`${sideCard} rotate-7`}
        >
          <img src={right.image} alt="" className="size-full object-cover" />
        </button>
      </div>
    </section>
  );
}

export default RecentCourses;
