import Dock from "../components/Dock"
import ContactForm from "../components/ContactForm"
import ExCard from "../components/ExCard"
import ProjectCard from "../components/ProjectCard"
import { experience } from "../data/experience"
import { projects } from "../data/projects"

export default async function Home() {
  return (
    <div className="content">
      <Dock />
      <main>
        <section id="about">
          <h2 className="sticky-header">About</h2>
          <p>
            Hi, I'm glad you're here! You're more than welcome to skip to
            the <a href="#experience">experience</a> or <a href="#projects">projects</a> sections
            but I'd love to tell you a bit about myself first :)
          </p>
          <p>
            I've been coding since I was 12. I didn't love it at first though, so I took a break from it and only
            picked it up again when I was a freshman at Brigham Young University. I graduated in December
            of 2025 with a degree in computer science and an emphasis in software engineering. I love building
            practical APIs, elegant interfaces, and purposeful services.
          </p>
          <p>
            When I'm not at my computer, I'm usually playing board games, baking with my sourdough 
            starter, at the gym, or spending quality time with my beautiful wife. Shoutout to my 
            beloved <a href="https://hayleynickels.framer.website/" target='_blank' rel="noreferrer">Hayley</a>{" "} 
            for the artwork on this page.
          </p>
          <div className="inline-imgs">
            <img className="about-baking" src="/baking.png" alt="baking" width={1547} height={1434} />
            <img className="about-couple" src="/Heau.png" alt="Beau and Hayley" width={1337} height={1151} />
          </div>
        </section>

        <section id="experience">
          <h2 className="sticky-header section-header-spaced">Experience</h2>
          <div>
            {experience.map((ex) => (
              <ExCard key={ex.role + ex.co} ex={ex} />
            ))}
          </div>
        </section>

        <section id="projects">
          <h2 className="sticky-header section-header-spaced">Projects</h2>
          <div className="projects-grid">
            {projects.map((prj) => (
              <ProjectCard key={prj.name} project={prj} />
            ))}
          </div>
        </section>

        <section id="contact">
          <h2 className="sticky-header">Contact</h2>
          <div>
            <img className="contact-portrait" src="/Beau.png" alt="Beau" width={422} height={1151} />
            <img className="contact-couple" src="/Heau.png" alt="Hayley and Beau" width={1337} height={1151} />
            <div>
              <p>
                I am always looking for opportunities to bring your dreams to life. If you want to hire a developer 
                with a commitment to excellence and an enthusiasm for learning new technologies, reach out to me 
                on <a href="https://www.linkedin.com/in/beau-yancey" target="_blank" rel="noreferrer">LinkedIn</a> today.
              </p>
              <ContactForm />
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
