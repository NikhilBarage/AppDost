function FeaturedProjects() {
    return(
        <section className="projects">
            <h2>Our Featured Projects</h2>
            <p className="subtitle">
              Real solutions for real businesses – explore our successful projects
            </p>

            <div className="project-grid">
              <div className="project-card">
                <img src="beu.png" alt="BEU Mate" className="project-img" />
                <span className="tag">Personal Educational Platform</span>
                <h3>BEU Mate – Bihar Engineering</h3>
                <p>
                  An AI-powered study companion for B.Tech students offering
                  personalized learning, career guidance, and placement preparation.
                </p>
                <div className="tags">
                  <span>React Native</span>
                  <span>AI/ML</span>
                  <span>AWS</span>
                </div>
                <div className="buttons">
                  <a href="#" className="btn green">Play Store</a>
                  <a href="#" className="btn blue">Website</a>
                </div>
              </div>

              <div className="project-card">
                <img src="devskillquest.png" alt="DevSkillQuest" className="project-img" />
                <span className="tag">Educational Platform</span>
                <h3>DevSkillQuest</h3>
                <p>
                  An interactive learning platform designed for aspiring developers
                  to master coding skills through hands-on projects and challenges.
                </p>
                <div className="tags">
                  <span>Next.js</span>
                  <span>TypeScript</span>
                  <span>PostgreSQL</span>
                </div>
                <div className="buttons">
                  <a href="#" className="btn blue">Website</a>
                </div>
              </div>

              <div className="project-card">
                <img src="twc.png" alt="The Weddings Chapter" className="project-img" />
                <span className="tag">Wedding Planning Portal</span>
                <h3>The Weddings Chapter</h3>
                <p>
                  A premium wedding planning platform connecting couples with top
                  vendors, venues, and services. Features vendor tools and automation.
                </p>
                <div className="tags">
                  <span>PHP</span>
                  <span>Laravel</span>
                  <span>MySQL</span>
                </div>
                <div className="buttons">
                  <a href="#" className="btn blue">Website</a>
                </div>
              </div>
            </div>
            
            <button className="btn-view-all">View All Projects →</button>

        </section>
    );
}


export default FeaturedProjects;