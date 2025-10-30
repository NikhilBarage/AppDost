function About() {
    return(
        <section className="about-section">
            <div className="about-header">
                <button className="about-badge">ABOUT APPDOST</button>
                <h2>
                Your Trusted Partner for{" "}
                <span className="highlight">Complete Digital Transformation</span>
                </h2>
                <p>
                Your trusted partner for complete digital transformation. We are a dynamic,
                innovation-driven IT solutions provider specializing in turning visionary ideas into powerful,
                market-ready products. Our mission is to empower businesses with cutting-edge technology
                solutions that drive growth, enhance user experiences, and create lasting digital impact.
                </p>
            </div>

            <div className="expertise-section">
                <h3>
                <span className="emoji">💼</span> What We Do
                </h3>
                <p className="subtitle">Our Core Expertise</p>

                <div className="expertise-grid">
                <div className="expertise-card">
                    <div className="icon">🎨</div>
                    <h4>UI/UX Design Excellence</h4>
                    <p>
                    Crafting intuitive, user-centric designs that guarantee exceptional user satisfaction
                    and engagement. We believe great design is invisible—it just works.
                    </p>
                </div>

                <div className="expertise-card">
                    <div className="icon">💻</div>
                    <h4>Custom Software Development</h4>
                    <p>
                    Building robust, scalable enterprise solutions tailored to your unique business
                    requirements. From concept to deployment, we deliver excellence at every stage.
                    </p>
                </div>

                <div className="expertise-card">
                    <div className="icon">🌐</div>
                    <h4>Web Application Development</h4>
                    <p>
                    Creating responsive, high-performance web applications using the latest frameworks
                    and technologies. Your digital presence, perfected.
                    </p>
                </div>

                <div className="expertise-card">
                    <div className="icon">📱</div>
                    <h4>Mobile App Development</h4>
                    <p>
                    Developing native and cross-platform mobile applications that users love. iOS, Android,
                    or hybrid—we’ve got you covered.
                    </p>
                </div>

                <div className="expertise-card">
                    <div className="icon">🛠</div>
                    <h4>Full-Stack Development</h4>
                    <p>
                    End-to-end development expertise covering frontend elegance, backend power, database
                    optimization, and cloud infrastructure.
                    </p>
                </div>

                <div className="expertise-card">
                    <div className="icon">🚀</div>
                    <h4>Digital Transformation Consulting</h4>
                    <p>
                    Strategic guidance to help businesses navigate their digital journey, from legacy
                    system modernization to cloud migration.
                    </p>
                </div>
                </div>
            </div>
            </section>
    );
}

export default About;