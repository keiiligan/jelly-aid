const linkStyle =
  "relative cursor-pointer after:absolute after:inset-x-0 after:-bottom-1 after:h-[3px] after:origin-left after:bg-white after:transition-transform after:duration-300";

const links = [
  { page: "home", label: "Home" },
  { page: "challenges", label: "Challenges" },
  { page: "camera", label: "Camera" },
];

function Navbar({ page, user, onNavigate }) {
  return (
    <header className="fixed inset-x-0 top-0 z-20 hidden h-20 items-center justify-between bg-jelly-indigo/70 px-6 text-white backdrop-blur-md md:flex lg:px-12">
      <span className="font-logo text-4xl text-jelly-logo">JELLY-AID</span>

      <nav className="flex items-center gap-5 font-bold lg:gap-8 lg:text-2xl">
        {links.map((link) => (
          <button
            key={link.page}
            type="button"
            onClick={() => onNavigate(link.page)}
            className={`${linkStyle} ${link.page === page ? "after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100"}`}
          >
            {link.label}
          </button>
        ))}

        {user ? (
          <button
            type="button"
            aria-label="My profile"
            onClick={() => onNavigate("profile")}
            className="cursor-pointer"
          >
            <img
              src="/pictures/avatar.jpg"
              alt=""
              className="size-14 rounded-full border-2 border-white object-cover transition hover:scale-110"
            />
          </button>
        ) : (
          <>
            <button
              type="button"
              onClick={() => onNavigate("login")}
              className="cursor-pointer rounded-full border border-jelly-navy bg-white px-6 py-1.5 text-black"
            >
              Log In
            </button>
            <button
              type="button"
              onClick={() => onNavigate("signup")}
              className="cursor-pointer rounded-full border border-jelly-navy bg-jelly-sky px-6 py-1.5"
            >
              Sign Up
            </button>
          </>
        )}
      </nav>
    </header>
  );
}

export default Navbar;
