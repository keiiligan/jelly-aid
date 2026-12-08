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
import Challenges from "./components/Challenges";
import Quiz from "./components/Quiz";
import Profile from "./components/Profile";
import courses from "./data/courses";
import questions from "./data/questions";

function App() {
  const [page, setPage] = useState("home");
  const [user, setUser] = useState(null);
  const [searchText, setSearchText] = useState("");
  const [activeTab, setActiveTab] = useState("Popular");
  const [unlocked, setUnlocked] = useState(1);
  const [quizLevel, setQuizLevel] = useState(1);
  const [stars, setStars] = useState(0);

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
    const needsAccount = newPage === "profile" && !user;
    setPage(needsAccount ? "signup" : newPage);
    window.scrollTo(0, 0);
  }

  function handleUser(newUser) {
    setUser(newUser);
    navigate("home");
  }

  function handleLogout() {
    setUser(null);
    navigate("home");
  }

  function startQuiz(level) {
    setQuizLevel(level);
    navigate("quiz");
  }

  function finishQuiz(score) {
    setStars(stars + score);
    if (score >= 4 && quizLevel === unlocked) setUnlocked(unlocked + 1);
  }

  if (page === "signup")
    return <SignUpForm onSignUp={handleUser} onNavigate={navigate} />;
  if (page === "login")
    return <LoginForm onLogin={handleUser} onNavigate={navigate} />;
  if (page === "quiz") {
    return (
      <Quiz
        level={quizLevel}
        questions={
          quizLevel % 2 === 1 ? questions.slice(0, 5) : questions.slice(5)
        }
        onFinish={finishQuiz}
        onExit={() => navigate("challenges")}
      />
    );
  }

  return (
    <div className="min-h-screen bg-jelly-light">
      <Navbar page={page} user={user} onNavigate={navigate} />

      {page === "home" && (
        <>
          <Hero courses={courses} />
          <main className="relative pb-30 md:pb-10">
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
        </>
      )}

      {page === "challenges" && (
        <Challenges unlocked={unlocked} onStart={startQuiz} />
      )}

      {page === "profile" && (
        <Profile
          user={user}
          stars={stars}
          courses={courses.slice(3, 7)}
          onLogout={handleLogout}
        />
      )}

      {page === "camera" && (
        <p className="pt-40 text-center text-2xl font-bold">Coming soon!</p>
      )}

      <BottomNav page={page} onNavigate={navigate} />
    </div>
  );
}

export default App;
