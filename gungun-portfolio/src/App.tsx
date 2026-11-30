import Nav from "./sections/Nav";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Projects from "./sections/Projects";
import Experience from "./sections/Experience";
import Skills from "./sections/Skills";
import Education from "./sections/Education";
import Achievements from "./sections/Achievements";
import Contact from "./sections/Contact";
export default function App() {
  return (
    <>
      <Nav />
      <main className="overflow-x-clip">
        <Hero /><About /><Projects /><Experience /><Skills /><Education /><Achievements /><Contact />
      </main>
    </>
  );
}
