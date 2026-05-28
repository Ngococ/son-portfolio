export default function Portfolio() {
  const skills = [
    "Java",
    ".NET",
    "React",
    "JavaScript",
    "HTML",
    "CSS",
    "SQL Server",
    "Git",
    "Japanese",
  ];

  const projects = [
    {
      title: "Shoes Shopping Website",
      description:
        "E-commerce website built using Java Servlet, JSP, JSTL and SQL Server.",
      tech: "Java Servlet • SQL Server • Bootstrap",
    },
    {
      title: "Student Management System",
      description:
        "CRUD management system with authentication and database integration.",
      tech: "Java • SQL Server • JDBC",
    },
    {
      title: "Portfolio Website",
      description:
        "Modern responsive portfolio using React and Tailwind CSS.",
      tech: "React • Tailwind CSS • Vite",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white overflow-x-hidden">
      {/* Background Glow */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-500/20 blur-3xl rounded-full" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/20 blur-3xl rounded-full" />
      </div>

      {/* Navbar */}
      <header className="sticky top-0 z-50 backdrop-blur-xl border-b border-white/10 bg-slate-950/70">
        <nav className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold tracking-wide text-cyan-400">
            Son.dev
          </h1>

          <ul className="hidden md:flex gap-8 text-sm font-medium text-slate-300">
            <li>
              <a href="#about" className="hover:text-cyan-400 transition">
                About
              </a>
            </li>
            <li>
              <a href="#skills" className="hover:text-cyan-400 transition">
                Skills
              </a>
            </li>
            <li>
              <a href="#projects" className="hover:text-cyan-400 transition">
                Projects
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:text-cyan-400 transition">
                Contact
              </a>
            </li>
          </ul>
        </nav>
      </header>

      {/* Hero */}
      <section className="min-h-screen flex items-center px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center w-full">
          <div>
            <p className="text-cyan-400 font-semibold tracking-widest uppercase mb-4">
              Software Engineering Student
            </p>

            <h1 className="text-5xl md:text-7xl font-black leading-tight mb-6">
              Nguyen
              <span className="text-cyan-400"> Ngoc Son</span>
            </h1>

            <div className="text-slate-300 text-lg leading-8 max-w-2xl mb-8 space-y-2">
  <p>
    Backend Developer Intern (.NET)
  </p>

  <p>
    I am passionate about Web Development, Java, .NET, SQL Server,
    and modern frontend technologies.
  </p>

  <div className="pt-4 space-y-1 text-base">
    <p><span className="text-cyan-400 font-semibold">Full Name:</span> Nguyễn Ngọc Sơn</p>

    <p><span className="text-cyan-400 font-semibold">Date of Birth:</span> 29/08/2004</p>

    <p><span className="text-cyan-400 font-semibold">Gender:</span> Male</p>

    <p><span className="text-cyan-400 font-semibold">Phone:</span> 0975268459</p>

    <p><span className="text-cyan-400 font-semibold">Email:</span> son290804@gmail.com</p>

    <p>
      <span className="text-cyan-400 font-semibold">Facebook:</span>{" "}
      <a
        href="https://www.facebook.com/share/1BTpKU43VY/?mibextid=wwXIfr"
        target="_blank"
        className="hover:text-cyan-400 underline"
      >
        Visit Profile
      </a>
    </p>

    <p>
      <span className="text-cyan-400 font-semibold">Address:</span>{" "}
      Tổ 4, Thôn Xuân Mai, Xã Xuân Mai, Hà Nội
    </p>
  </div>
</div>

            <div className="flex flex-wrap gap-4">
              <button className="px-6 py-3 bg-cyan-500 hover:bg-cyan-400 transition rounded-2xl font-semibold shadow-lg shadow-cyan-500/30">
                View Projects
              </button>

              <button className="px-6 py-3 border border-white/20 hover:border-cyan-400 hover:text-cyan-400 transition rounded-2xl font-semibold">
                Contact Me
              </button>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-cyan-500/30 blur-3xl rounded-full" />

              <div className="relative w-80 h-80 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl flex items-center justify-center shadow-2xl">
                <div className="text-center">
                  <div className="text-7xl mb-4">💻</div>
                  <p className="text-xl font-semibold text-cyan-400">
                    Fullstack Developer
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold mb-10 text-center">
            About Me
          </h2>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-10 backdrop-blur-xl shadow-xl">
            <p className="text-slate-300 text-lg leading-9">
              I am currently studying Software Engineering at FPT University.
              My main focus is becoming a Fullstack Developer and BrSE in the
              future. I enjoy learning backend systems, frontend UI design,
              database management, and Japanese communication.
            </p>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-14">Skills</h2>

          <div className="flex flex-wrap justify-center gap-5">
            {skills.map((skill) => (
              <div
                key={skill}
                className="px-6 py-3 rounded-2xl bg-white/5 border border-white/10 hover:border-cyan-400 hover:scale-105 transition-all duration-300 backdrop-blur-xl"
              >
                <span className="font-medium">{skill}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-14">
            Featured Projects
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <div
                key={project.title}
                className="group bg-white/5 border border-white/10 rounded-3xl overflow-hidden hover:border-cyan-400 transition-all duration-300 hover:-translate-y-2 backdrop-blur-xl"
              >
                <div className="h-52 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 flex items-center justify-center text-6xl">
                  🚀
                </div>

                <div className="p-8">
                  <h3 className="text-2xl font-bold mb-4 group-hover:text-cyan-400 transition">
                    {project.title}
                  </h3>

                  <p className="text-slate-300 leading-7 mb-6">
                    {project.description}
                  </p>

                  <div className="text-sm text-cyan-400 mb-6">
                    {project.tech}
                  </div>

                  <div className="flex gap-4">
                    <button className="px-4 py-2 bg-cyan-500 hover:bg-cyan-400 transition rounded-xl text-sm font-semibold">
                      Live Demo
                    </button>

                    <button className="px-4 py-2 border border-white/20 hover:border-cyan-400 hover:text-cyan-400 transition rounded-xl text-sm font-semibold">
                      GitHub
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-8">Contact Me</h2>

          <p className="text-slate-300 text-lg leading-8 mb-10">
            I am currently looking for opportunities to improve my software
            engineering skills and collaborate on real-world projects.
          </p>

          <div className="flex flex-wrap justify-center gap-6">
            <a
              href="mailto:son290804@gmail.com"
              className="px-6 py-3 bg-cyan-500 hover:bg-cyan-400 transition rounded-2xl font-semibold"
            >
              Email Me
            </a>

            <a
              href="https://github.com"
              className="px-6 py-3 border border-white/20 hover:border-cyan-400 hover:text-cyan-400 transition rounded-2xl font-semibold"
            >
              GitHub
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8 text-center text-slate-400">
        © 2026 Nguyen Ngoc Son. All rights reserved.
      </footer>
    </div>
  );
}
