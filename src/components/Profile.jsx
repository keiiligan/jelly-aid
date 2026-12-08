import CourseCard from "./CourseCard";

const cardStyle = "rounded-[20px] bg-white p-5 shadow-md";
const titleStyle = "text-xl font-bold text-[#3f66c4]";

function Profile({ user, stars, courses, onLogout, onOpenCourse }) {
  const information = [
    { label: "Email Address", value: user.email },
    { label: "Phone Number", value: "+63 987 198 8735" },
    { label: "Joined", value: "23 June 2025" },
  ];

  const overview = [
    { icon: "🔥", value: "103", label: "Day streak" },
    { icon: "⚡", value: "27903", label: "Total XP" },
    { icon: "🏅", value: "Gold", label: "League" },
    { icon: "⭐", value: stars, label: "Quiz stars" },
  ];

  return (
    <main className="mx-auto grid max-w-7xl animate-text-in gap-4 p-4 pb-30 md:grid-cols-2 md:px-6 md:pt-25 md:pb-6">
      <div className="space-y-4">
        <section className={`${cardStyle} text-center`}>
          <img
            src="pictures/cover.jpg"
            alt=""
            className="h-36 w-full rounded-xl object-cover md:h-48"
          />
          <img
            src="pictures/avatar.jpg"
            alt="Profile"
            className="mx-auto -mt-16 size-32 rounded-full border-4 border-white object-cover md:-mt-22 md:size-44"
          />
          <h1 className={`mt-2 ${titleStyle}`}>{user.name}</h1>
          <p className="text-gray-500">@{user.username}</p>
          <div className="mt-4 grid grid-cols-2 divide-x divide-gray-300 border-t border-gray-300 pt-4 font-bold text-jelly-navy">
            <p>20 Following</p>
            <p>20 Followers</p>
          </div>
          <button
            type="button"
            onClick={onLogout}
            className="mt-5 cursor-pointer rounded-full border-2 border-jelly-blue px-8 py-2 font-bold text-jelly-navy transition hover:bg-jelly-pale"
          >
            Log out
          </button>
        </section>

        <section className={cardStyle}>
          <h2 className={titleStyle}>Overview</h2>
          <div className="mt-3 grid grid-cols-2 gap-3">
            {overview.map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-3 rounded-xl border-2 border-jelly-light px-3 py-2"
              >
                <span className="text-2xl">{item.icon}</span>
                <p className="text-sm">
                  <span className="block font-bold">{item.value}</span>
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="min-w-0 space-y-4">
        <section className={cardStyle}>
          <h2 className={titleStyle}>Bio</h2>
          <p className="mt-2 text-jelly-navy">
            A passionate learner exploring the world of languages and cultures.
            Currently focused on mastering sign language.
          </p>
        </section>

        <section className={cardStyle}>
          <h2 className={titleStyle}>Information</h2>
          {information.map((item) => (
            <p
              key={item.label}
              className="mt-4 flex justify-between gap-4 text-sm md:text-base"
            >
              <span className="shrink-0 text-jelly-blue">{item.label}</span>
              <span className="truncate">{item.value}</span>
            </p>
          ))}
        </section>

        <section className={cardStyle}>
          <h2 className="text-xl font-bold">Recents</h2>
          <div className="flex gap-4 overflow-x-auto pt-3 pb-4 [scrollbar-width:thin]">
            {courses.map((course) => (
              <div key={course.id} className="w-68 shrink-0 lg:w-80">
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
          </div>
        </section>
      </div>
    </main>
  );
}

export default Profile;
