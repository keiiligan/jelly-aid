import Navbar from "./components/Navbar";
import BottomNav from "./components/BottomNav";
import Hero from "./components/Hero";
import courses from "./data/courses";

function App() {
  return (
    <div className="min-h-screen bg-jelly-light pb-20 md:pb-0">
      <Navbar />
      <Hero courses={courses} />
      <BottomNav />
    </div>
  );
}

export default App;
