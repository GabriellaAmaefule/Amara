
import Navbar from "./components/Navbar";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen text-white pt-[76px] relative">

      <Navbar />



      {/* HERO SECTION */}
      <section
        id="home"
        className="min-h-[85vh] flex items-center px-6 md:px-16 py-16"
      >
        <div className="max-w-7xl mx-auto w-full min-w-0 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

          {/* LEFT SIDE - INTRODUCTION */}
          <div className="min-w-0 w-full">
            <p className="text-purple-400 font-medium mb-4">
              Hello, I'm MargaretMary
            </p>

            <h1 className="text-4xl md:text-6xl font-bold leading-tight break-words">
              Building Digital Experiences Through
              <span className="text-purple-500"> Design & Code.</span>
            </h1>

            <p className="text-gray-300 text-lg mt-6 max-w-xl leading-relaxed break-words">
              I'm a Web Developer and UI/UX Designer passionate about
              creating beautiful, user-friendly and functional digital
              experiences.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">
              <a
                href="#projects"
                className="bg-purple-600 hover:bg-purple-700 px-7 py-3 rounded-lg font-semibold transition"
              >
                View My Work
              </a>

              <a
                href="#contact"
                className="border border-gray-600 hover:border-purple-500 px-7 py-3 rounded-lg font-semibold transition"
              >
                Contact Me
              </a>
            </div>
          </div>

          {/* RIGHT SIDE - PROFILE PHOTO PLACEHOLDER */}

          <div className="min-w-0 w-full flex justify-center md:justify-end">
            <div className="w-72 sm:w-80 md:w-96 rounded-2xl border-2 border-purple-500 bg-gray-800/60 overflow-hidden">
              <img
                src="/fil.png"
                alt="MargaretMary"
                className="block w-full h-auto object-contain"
              />
            </div>
          </div>


        </div>
      </section>



      
      {/* ABOUT SECTION */}
      <section
        id="about"
        className="py-24 px-6 md:px-16 bg-transparent"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

          {/* ABOUT TEXT */}
          <div className="min-w-0 text-center md:text-left">

            <p className="text-purple-400 font-semibold mb-3 tracking-widest">
              GET TO KNOW ME
            </p>

            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              About <span className="text-purple-500">Me</span>
            </h2>

            <p className="text-gray-300 leading-8 mb-5">
              Hi, I'm Amaefule MargaretMary, a Full Stack Web Developer and UI/UX Designer
              who enjoys turning ideas into meaningful digital experiences.
              I'm interested in creating websites and interfaces that are
              visually appealing, easy to use and functional.
            </p>

            <p className="text-gray-300 leading-8 mb-5">
              My interest in both design and development allows me to
              approach projects from different perspectives. I enjoy
              designing user-friendly interfaces in Figma and bringing
              those designs to life using HTML, CSS, JavaScript, Next.js and Python.
            </p>

            <p className="text-gray-300 leading-8 mb-8">
              I'm always exploring new ideas, learning new technologies
              and improving my skills. My goal is to create digital
              experiences that solve problems and make everyday tasks easier.
            </p>

            <a
              href="#contact"
              className="inline-block bg-purple-600 hover:bg-purple-700 px-7 py-3 rounded-lg font-semibold transition"
            >
              Let's Talk
            </a>

          </div>

          {/* PROFILE PHOTO */}
          <div className="min-w-0 w-full flex justify-center md:justify-end">
            <div className="w-72 sm:w-80 md:w-96 rounded-2xl border-2 border-purple-500 bg-gray-800/60 overflow-hidden shadow-xl shadow-purple-900/20">
              <img
                src="/ary.png"
                alt="Portrait of MargaretMary"
                className="block w-full h-auto object-contain"
              />
            </div>
          </div>

        </div>
      </section>

      {/* SKILLS SECTION */}
      <section
        id="skills"
        className="py-24 px-6 md:px-16 bg-transparent"
      >
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-14">
            <p className="text-purple-400 font-semibold mb-3">
              WHAT I DO
            </p>

            <h2 className="text-4xl font-bold">
              My <span className="text-purple-500">Skills</span>
            </h2>

            <p className="text-gray-300 mt-4">
              Technologies and tools I use to bring ideas to life.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

            <div className="bg-gray-900/70 p-8 rounded-xl border border-gray-800 hover:border-purple-500 transition">
              <h3 className="text-xl font-bold mb-4 text-purple-400">HTML5</h3>
              <p className="text-gray-300">Building structured and accessible web pages.</p>
            </div>

            <div className="bg-gray-900/70 p-8 rounded-xl border border-gray-800 hover:border-purple-500 transition">
              <h3 className="text-xl font-bold mb-4 text-purple-400">CSS & Tailwind CSS</h3>
              <p className="text-gray-300">Creating beautiful and responsive website layouts.</p>
            </div>

            <div className="bg-gray-900/70 p-8 rounded-xl border border-gray-800 hover:border-purple-500 transition">
              <h3 className="text-xl font-bold mb-4 text-purple-400">JavaScript</h3>
              <p className="text-gray-300">Adding functionality and interactivity to websites.</p>
            </div>

            <div className="bg-gray-900/70 p-8 rounded-xl border border-gray-800 hover:border-purple-500 transition">
              <h3 className="text-xl font-bold mb-4 text-purple-400">Next.js</h3>
              <p className="text-gray-300">Building modern web applications with React.</p>
            </div>

            <div className="bg-gray-900/70 p-8 rounded-xl border border-gray-800 hover:border-purple-500 transition">
              <h3 className="text-xl font-bold mb-4 text-purple-400">Figma</h3>
              <p className="text-gray-300">Designing wireframes, prototypes and user interfaces.</p>
            </div>

            <div className="bg-gray-900/70 p-8 rounded-xl border border-gray-800 hover:border-purple-500 transition">
              <h3 className="text-xl font-bold mb-4 text-purple-400">UI/UX Design</h3>
              <p className="text-gray-300">Creating user-friendly and meaningful digital experiences.</p>
            </div>

          </div>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section
        id="projects"
        className="py-24 px-6 md:px-16 bg-transparent"
      >
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-14">
            <p className="text-purple-400 font-semibold mb-3">
              MY RECENT WORK
            </p>

            <h2 className="text-4xl font-bold">
              My <span className="text-purple-500">Projects</span>
            </h2>

            <p className="text-gray-300 mt-4">
              A selection of projects I've worked on.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">

            {/* PROJECT 1 */}
            <div className="bg-gray-950/80 rounded-xl overflow-hidden border border-gray-800 hover:border-purple-500 transition">
              <div className="h-52 bg-purple-950/80 flex items-center justify-center">
                <img src="/hot.png" alt="pic" className="h-full w-full" />
              </div>

              <div className="p-7">
                <h3 className="text-xl font-bold mb-3">LogiTrack</h3>
                <p className="text-gray-300 leading-7 mb-5">
                  A dashboard designed to manage shipments, track deliveries
                  and monitor logistics activities.
                </p>
                <p className="text-purple-400 text-sm">
                  Next.js • Tailwind CSS • JavaScript
                </p>
                <a href="https://logistic-zeta-two.vercel.app/" target="_blank"><h5>View Project</h5></a>

              </div>
            </div>

            {/* PROJECT 2 */}
            <div className="bg-gray-950/80 rounded-xl overflow-hidden border border-gray-800 hover:border-purple-500 transition">
              <div className="h-52 bg-blue-950/80 flex items-center justify-center">
                <img src="/aura.png" alt="pic" className="h-full w-full" />
              </div>

              <div className="p-7">
                <h3 className="text-xl font-bold mb-3">Aura Studio</h3>
                <p className="text-gray-300 leading-7 mb-5">
                  A clean, modern, and responsive landing page for Aura Studio, a London-based creative agency specializing in branding, UI/UX design and web design. Built with Next.js and Tailwind CSS, the website showcases the
                  agency`s services and includes a simple contact form for potential clients.
                </p>
                <p className="text-purple-400 text-sm">
                  Next.js • Tailwind CSS • JavaScript
                </p>
                <a href="https://aura-gabi.vercel.app/" target="_blank"><h5>View Project</h5></a>
              </div>
            </div>

            {/* PROJECT 3 */}
            <div className="bg-gray-950/80 rounded-xl overflow-hidden border border-gray-800 hover:border-purple-500 transition">
              <div className="h-52 bg-pink-950/80 flex items-center justify-center">
                <img src="/task.png" alt="pic" className="h-full w-full" />
              </div>

              <div className="p-7">
                <h3 className="text-xl font-bold mb-3">Task Management</h3>
                <p className="text-gray-300 leading-7 mb-5">
                  A lightweight, web-based task management solution engineered for operations teams to track daily activities,
                  prevent duplicate efforts, and improve accountability.
                </p>
                <p className="text-purple-400 text-sm">
                  Next.js • Tailwind CSS • JavaScript
                </p>
                <a href="https://task-tracker-xi-three-75.vercel.app/" target="_blank"><h6>View Project</h6></a>
              </div>
            </div>

            {/* PROJECT 4 */}
            <div className="bg-gray-950/80 rounded-xl overflow-hidden border border-gray-800 hover:border-purple-500 transition">
              <div className="h-52 bg-green-950/80 flex items-center justify-center">
                <img src="/scr.png" alt="photo" className="h-full w-full" />
              </div>

              <div className="p-7">
                <h3 className="text-xl font-bold mb-3">Cine Page</h3>
                <p className="text-gray-300 leading-7 mb-5">
                 A modern movie website designed to help users explore 
                 trending movies and find their next favourite file.
                </p>
                <p className="text-purple-400 text-sm">
                  Next.js • Tailwind CSS • JavaScript
                </p>
                <span className="inline-block mt-4 text-xs text-yellow-400">
                  In Progress
                </span>
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* CONTACT SECTION */}
      <section
        id="contact"
        className="py-24 px-6 md:px-16 bg-transparent"
      >
        <div className="max-w-3xl mx-auto">

          <div className="text-center mb-12">
            <p className="text-purple-400 font-semibold mb-3">
              GET IN TOUCH
            </p>

            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Let's Work <span className="text-purple-500">Together</span>
            </h2>

            <p className="text-gray-300 leading-8">
              Have a project in mind or an opportunity you'd like to discuss?
              Send me a message.
            </p>
          </div>

          <form
            action="https://formspree.io/f/xwlodzrj"
            method="POST"
            className="bg-gray-950/70 border border-gray-800 rounded-2xl p-6 md:p-10 space-y-6"
          >
            <div>
              <label className="block text-gray-300 mb-2">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                required
                className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white outline-none focus:border-purple-500"
              />
            </div>

            <div>
              <label className="block text-gray-300 mb-2">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email address"
                required
                className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white outline-none focus:border-purple-500"
              />
            </div>

            <div>
              <label className="block text-gray-300 mb-2">
                Subject
              </label>
              <input
                type="text"
                name="subject"
                placeholder="What is your message about?"
                required
                className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white outline-none focus:border-purple-500"
              />
            </div>

            <div>
              <label className="block text-gray-300 mb-2">
                Message
              </label>
              <textarea
                name="message"
                rows="5"
                placeholder="Write your message here..."
                required
                className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white outline-none focus:border-purple-500 resize-y"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-4 rounded-lg transition"
            >
              Send Message
            </button>
          </form>
          <div className="flex justify-center flex-wrap gap-8 mt-12 text-gray-300">
            <a href="https://linkedin.com/in/amaefule-margaretmary-529b49371" target="_blank" rel="noopener noreferrer" className="hover:text-purple-400 transition">
              LinkedIn
            </a>
            <a href="https://github.com/GabriellaAmaefule" target="_blank" rel="noopener noreferrer" className="hover:text-purple-400 transition">
              GitHub
            </a>

          </div>


        </div>
      </section>

    {/* FOOTER */ }
    < footer className = "bg-gray-900/80 border-t border-gray-800 px-6 md:px-16 py-8" >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-5">

        <Link href="/" className="text-xl font-bold text-white">
          <h6>Designed and build by</h6> Margaret<span className="text-purple-500">.</span>
        </Link>

        <p className="text-gray-300 text-sm text-center">
          © 2026 MargaretMary. All rights reserved.
        </p>

        <a href="#home" className="text-purple-400 hover:text-purple-300 text-sm">
          Back to Top ↑
        </a>

      </div>
      </footer >

    </main >
  );
}
