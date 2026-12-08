const items = [
  { page: "home", label: "Home", icon: "/pictures/icon-home.png" },
  {
    page: "challenges",
    label: "Challenges",
    icon: "/pictures/icon-challenges.png",
  },
  { page: "camera", label: "Camera", icon: "/pictures/icon-camera.png" },
  { page: "profile", label: "Profile", icon: "/pictures/icon-profile.png" },
];

function BottomNav({ page, onNavigate }) {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-20 flex h-13 items-center justify-around bg-jelly-blue md:hidden">
      {items.map((item) => (
        <button
          key={item.page}
          type="button"
          aria-label={item.label}
          onClick={() => onNavigate(item.page)}
          className={`flex size-17 items-center justify-center ${
            item.page === page
              ? "-mt-8 rounded-full border-6 border-jelly-blue bg-jelly-light"
              : ""
          }`}
        >
          <img src={item.icon} alt="" className="size-8 object-contain" />
        </button>
      ))}
    </nav>
  );
}

export default BottomNav;
