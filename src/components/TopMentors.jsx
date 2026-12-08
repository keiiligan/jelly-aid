function TopMentors() {
  return (
    <section className="relative px-5 pt-6 md:hidden">
      <h2 className="text-lg font-bold">Top Mentors</h2>

      <div className="mt-2 flex items-center gap-3 rounded-xl bg-jelly-pale p-3.5">
        <img
          src="/pictures/mentor.png"
          alt="Ethan Elizalde"
          className="h-20 w-21 rounded-xl object-cover"
        />
        <div>
          <h3 className="font-bold">Ethan Elizalde</h3>
          <p className="text-[13px]">Sign Language Advocate</p>
        </div>
      </div>
    </section>
  );
}

export default TopMentors;
