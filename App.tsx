
import React from 'react';
import Layout from './components/Layout';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Projects from './components/Projects';
import Contact from './components/Contact';
import ThemeSwitcher from './components/ThemeSwitcher';
import { ThemeProvider } from './context/ThemeContext';

function App() {
  return (
    <ThemeProvider>
      <Layout>
        <Hero />
        <About />
        <Services />
        <Projects />
        <Contact />
        <ThemeSwitcher />
      </Layout>
    </ThemeProvider>
  );
}

export default App;
