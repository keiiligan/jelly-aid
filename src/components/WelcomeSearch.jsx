function WelcomeSearch({ userName, searchText, onSearchChange }) {
  return (
    <section className="relative px-7 pt-7 md:flex md:items-center md:gap-8 md:px-12 md:pt-8 md:pr-56">
      <img
        src="/pictures/jelly-pastel.png"
        alt=""
        className="pointer-events-none absolute -top-10 right-0 h-50 md:-top-16 md:h-72"
      />

      <div className="relative shrink-0">
        <h2 className="text-2xl font-bold lg:text-[40px] lg:leading-tight">
          Hello, {userName}
        </h2>
        <p className="text-lg lg:text-3xl">Let's start learning!</p>
      </div>

      <label className="relative mt-2 flex h-11 items-center gap-3 rounded-[15px] border border-jelly-indigo/50 bg-jelly-light/50 px-4 shadow-md md:mt-0 md:h-14 md:flex-1">
        <img src="/pictures/icon-search.png" alt="" className="h-6 md:h-9" />
        <input
          type="search"
          value={searchText}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Let's start learning!"
          aria-label="Search courses"
          className="w-full text-jelly-navy outline-none placeholder:text-jelly-hint md:text-xl"
        />
      </label>
    </section>
  );
}

export default WelcomeSearch;
