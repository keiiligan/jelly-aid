const linkStyle =
  "relative cursor-pointer after:absolute after:inset-x-0 after:-bottom-1 after:h-[3px] after:origin-left after:bg-white after:transition-transform after:duration-300";

function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-20 hidden h-20 items-center justify-between bg-jelly-indigo/70 px-6 text-white md:flex lg:px-12">
      <span className="font-logo text-4xl text-jelly-logo">JELLY-AID</span>

      <nav className="flex items-center gap-5 font-bold lg:gap-8 lg:text-2xl">
        <button type="button" className={`${linkStyle} after:scale-x-100`}>
          Home
        </button>
        <button
          type="button"
          className={`${linkStyle} after:scale-x-0 hover:after:scale-x-100`}
        >
          Challenges
        </button>
        <button
          type="button"
          className={`${linkStyle} after:scale-x-0 hover:after:scale-x-100`}
        >
          Camera
        </button>

        <button
          type="button"
          className="cursor-pointer rounded-full border border-jelly-navy bg-white px-6 py-1.5 text-black"
        >
          Log In
        </button>
        <button
          type="button"
          className="cursor-pointer rounded-full border border-jelly-navy bg-jelly-sky px-6 py-1.5"
        >
          Sign Up
        </button>
      </nav>
    </header>
  );
}

export default Navbar;
