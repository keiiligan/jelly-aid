import { useState } from "react";
import Navbar from "./components/Navbar";
import BottomNav from "./components/BottomNav";
import Hero from "./components/Hero";
import Waves from "./components/Waves";
import WelcomeSearch from "./components/WelcomeSearch";
import RecentCourses from "./components/RecentCourses";
import CourseTabs from "./components/CourseTabs";
import TopMentors from "./components/TopMentors";
import SignUpForm from "./components/SignUpForm";
import LoginForm from "./components/LoginForm";
import courses from "./data/courses";

function App() {
  const [page, setPage] = useState("home");
  const [user, setUser] = useState(null);
  const [searchText, setSearchText] = useState("");
  const [activeTab, setActiveTab] = useState("Popular");

  const search = searchText.trim().toLowerCase();

  const visibleCourses = courses.filter((course) => {
    if (search) {
      const text = `${course.title} ${course.type} ${course.language} ${course.author}`;
      return text.toLowerCase().includes(search);
    }
    if (activeTab === "Popular") return course.isPopular;
    return course.language === activeTab;
  });

  function handleTabChange(tab) {
    setActiveTab(tab);
    setSearchText("");
  }

  function navigate(newPage) {
    setPage(newPage);
    window.scrollTo(0, 0);
  }

  function handleUser(newUser) {
    setUser(newUser);
    navigate("home");
  }

  if (page === "signup")
    return <SignUpForm onSignUp={handleUser} onNavigate={navigate} />;
  if (page === "login")
    return <LoginForm onLogin={handleUser} onNavigate={navigate} />;

  return (
    <div className="min-h-screen bg-jelly-light pb-20 md:pb-0">
      <Navbar page={page} onNavigate={navigate} />
      <Hero courses={courses} />
      <main className="relative pb-10">
        <Waves />
        <WelcomeSearch
          userName={user ? user.name.split(" ")[0] : "User"}
          searchText={searchText}
          onSearchChange={setSearchText}
        />
        <RecentCourses />
        <CourseTabs
          courses={visibleCourses}
          activeTab={activeTab}
          isSearching={search !== ""}
          onTabChange={handleTabChange}
        />
        <TopMentors />
      </main>
      <BottomNav onNavigate={navigate} />
    </div>
  );
}

export default App;
