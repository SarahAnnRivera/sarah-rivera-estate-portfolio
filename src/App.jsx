import "./App.css";
import "./index.css";
import Nav from "./Components/Nav";
import Hero from "./Components/Hero";
import About from "./Components/About";
import Projects from "./Components/Projects";
import Footer from "./Components/Footer";
import ContactModal from "./Components/ContactModal";
import PropertyDetails from "./Components/PropertyDetails";
import { useState } from "react";
import { Routes, Route } from "react-router-dom";

function App() {
  const [isContactOpen, setIsContactOpen] = useState(false);

  return (
    <div>
      <Nav />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero />
              <About />
              <Projects />
            </>
          }
        />

        <Route
          path="/property/:id"
          element={<PropertyDetails />}
        />
      </Routes>

      <Footer />

      <button
        className="contact__floating"
        onClick={() => setIsContactOpen(true)}
      >
        ✉
      </button>

      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />
    </div>
  );
}

export default App;