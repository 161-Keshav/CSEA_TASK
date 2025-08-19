import React from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Events from './components/Events';
import './App.css';

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-900">
      <Navbar />
      <main className="flex-grow">
        <section className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">Welcome to Our Community</h1>
            <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto">
              Join us for exciting events and networking opportunities that will help you grow professionally.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button className="bg-white text-blue-600 font-bold py-3 px-8 rounded-full hover:bg-gray-100 transition duration-300 text-lg">
                Get Started
              </button>
              <button className="bg-transparent border-2 border-white text-white font-bold py-3 px-8 rounded-full hover:bg-white hover:text-blue-600 transition duration-300 text-lg">
                Learn More
              </button>
            </div>
          </div>
        </section>
        <div className="py-16 bg-gray-900">
          <Events />
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default App;
