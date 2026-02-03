

import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./Pages/Home";
import About from "./Pages/AboutUs";
import Blog from "./Pages/Blog";
import Contact from "./Pages/ContactUs";
import Footer from "./Components/Footer";
import "./App.css";

const App = () => {
  return (
    <Router>
      <div className="navContainerStyle">
        <Link className="linkStyle" to="/">
          Home
        </Link>
        <Link className="linkStyle" to="/about">
          About Us
        </Link>
        <Link className="linkStyle" to="/blog">
          Blog
        </Link>
        <Link className="linkStyle" to="/contact">
          Contact Us
        </Link>
      </div>

      <Routes>
        <Route path="/about" element={<About />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/" element={<Home />} />
      </Routes>

      <Footer />
    </Router>
  );
};

export default App;