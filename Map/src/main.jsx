import React, { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Toaster } from "react-hot-toast";
import "./index.css";
import Hero from "./Components/Hero.jsx";
import SecondSection from "./Components/SecondSection.jsx";
import Navbar from "./Components/Navbar.jsx";
import Third from "./Components/Third.jsx";
import Fourth from "./Components/Fourth.jsx";
import Fifth from "./Components/Fifth.jsx";
import Certoificate from "./Components/Certoificate.jsx";

// import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Toaster position="top-center" reverseOrder={false} />
    {/* <App /> */}
    <Navbar />
    <Hero />
    <SecondSection />
    <Third />
    <Fourth />
    <Certoificate />
    <Fifth />
  </StrictMode>,
);
