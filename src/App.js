import React from "react";
import "./App.css";


import First from './First';
import About from './About';
import Expertises from './Expertises';
import Services from './Services';
import Development from "./Development";
import FeaturedProjects from './FeaturedProjects';
import Innovation from './Innovation';
import Footer from './Footer';
import Header from "./Header";

function App() {
  return (
    <main>

      <Header />
      <First />

      <About />

      <Expertises />

      <Services />

      <Development />

      <FeaturedProjects />

      <Innovation />

      <Footer />

    </main>
  );
}

export default App;
