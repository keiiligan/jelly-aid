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
import Camera from "./components/Camera";
import CourseDetails from "./components/CourseDetails";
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
  const [courseId, setCourseId] = useState(1);
  const [doneLessons, setDoneLessons] = useState({});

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

  function openCourse(id) {
    setCourseId(id);
    navigate("course");
  }

  function getDone(course) {
    return doneLessons[course.id] || [];
  }

  function getPercent(course) {
    return Math.round((getDone(course).length / course.lessons.length) * 100);
  }

  function toggleLesson(name) {
    const done = doneLessons[courseId] || [];
    const updated = done.includes(name)
      ? done.filter((item) => item !== name)
      : [...done, name];
    setDoneLessons({ ...doneLessons, [courseId]: updated });
  }

  function startQuiz(level) {
    setQuizLevel(level);
    navigate("quiz");
  }

  function finishQuiz(score) {
    setStars(stars + score);
    if (score >= 4 && quizLevel === unlocked) setUnlocked(unlocked + 1);
  }

  const openedCourse = courses.find((course) => course.id === courseId);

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
          <Hero courses={courses} onOpenCourse={openCourse} />
          <main className="relative pb-30 md:pb-10">
            <Waves />
            <WelcomeSearch
              userName={user ? user.name.split(" ")[0] : "User"}
              searchText={searchText}
              onSearchChange={setSearchText}
            />
            <RecentCourses
              courses={[courses[2], courses[3], courses[5]]}
              percent={getPercent(courses[3])}
              onOpenCourse={openCourse}
            />
            <CourseTabs
              courses={visibleCourses}
              activeTab={activeTab}
              isSearching={search !== ""}
              onTabChange={handleTabChange}
              onOpenCourse={openCourse}
            />
            <TopMentors />
          </main>
        </>
      )}

      {page === "course" && (
        <CourseDetails
          course={openedCourse}
          done={getDone(openedCourse)}
          percent={getPercent(openedCourse)}
          onToggleLesson={toggleLesson}
          onNavigate={navigate}
        />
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
          onOpenCourse={openCourse}
        />
      )}

      {page === "camera" && <Camera />}

      <BottomNav page={page} onNavigate={navigate} />
    </div>
  );
}

export default App;
