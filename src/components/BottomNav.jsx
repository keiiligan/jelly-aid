function BottomNav({ onNavigate }) {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-20 flex h-13 items-center justify-around bg-jelly-blue md:hidden">
      <button
        type="button"
        aria-label="Home"
        onClick={() => onNavigate("home")}
        className="-mt-8 flex size-17 items-center justify-center rounded-full border-6 border-jelly-blue bg-jelly-light"
      >
        <img src="/pictures/icon-home.png" alt="" className="size-11" />
      </button>
      <button
        type="button"
        aria-label="Challenges"
        onClick={() => onNavigate("challenges")}
      >
        <img src="/pictures/icon-challenges.png" alt="" className="size-8" />
      </button>
      <button
        type="button"
        aria-label="Camera"
        onClick={() => onNavigate("camera")}
      >
        <img src="/pictures/icon-camera.png" alt="" className="size-8" />
      </button>
      <button
        type="button"
        aria-label="Profile"
        onClick={() => onNavigate("signup")}
      >
        <img src="/pictures/icon-profile.png" alt="" className="size-6" />
      </button>
    </nav>
  );
}

export default BottomNav;
