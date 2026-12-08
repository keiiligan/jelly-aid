import { useState } from "react";
import Navbar from "./components/Navbar";
import BottomNav from "./components/BottomNav";
import Hero from "./components/Hero";
import Waves from "./components/Waves";
import WelcomeSearch from "./components/WelcomeSearch";
import CourseTabs from "./components/CourseTabs";
import courses from "./data/courses";
import RecentCourses from "./components/RecentCourses";
import TopMentors from "./components/TopMentors";

function App() {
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

  return (
    <div className="min-h-screen bg-jelly-light pb-20 md:pb-0">
      <Navbar />
      <Hero courses={courses} />
      <main className="relative pb-10">
        <Waves />
        <WelcomeSearch
          userName="User"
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
      <BottomNav />
    </div>
  );
}

export default App;
