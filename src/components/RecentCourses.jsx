const sideCard =
  "h-39 w-36 shrink-0 rounded-[20px] border border-jelly-light object-cover shadow-lg";

function RecentCourses() {
  return (
    <section className="relative overflow-hidden pt-5 pb-3 md:hidden">
      <h2 className="px-5 text-lg font-bold">Recents</h2>

      <div className="mt-3 flex items-center justify-center gap-5 pb-4">
        <img
          src="/pictures/Pic3.png"
          alt=""
          className={`${sideCard} -rotate-7`}
        />

        <article className="relative h-39 w-68 shrink-0 overflow-hidden rounded-[20px] border border-jelly-light shadow-lg">
          <img
            src="/pictures/Pic4.png"
            alt=""
            className="size-full object-cover"
          />
          <div className="absolute inset-x-0 bottom-0 text-white">
            <p className="ml-auto w-fit rounded-t-md bg-jelly-navy/75 px-2 py-0.5 text-[11px] font-bold">
              4h 10m
            </p>
            <div className="bg-jelly-navy/75 px-3 py-1.5">
              <p className="text-[10px]">Learning Path</p>
              <h3 className="text-sm font-bold">Basic Sign Language</h3>
              <div className="flex items-center gap-2">
                <div className="h-1.5 flex-1 bg-white">
                  <div className="h-full w-1/2 bg-green-500" />
                </div>
                <p className="text-[10px] font-bold">2h 0m 30s left</p>
              </div>
            </div>
          </div>
        </article>

        <img
          src="/pictures/Pic6.png"
          alt=""
          className={`${sideCard} rotate-7`}
        />
      </div>
    </section>
  );
}

export default RecentCourses;
