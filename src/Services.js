function Services() {
    return(
        <section className="services-section">
            <h2>Our Services</h2>
            <p className="subtitle">Solutions tailored for modern businesses</p>

            <div className="services-grid">

            <div className="service-card">
                <div className="icon">📱</div>
                <h3>Android App Development</h3>
                <p>
                Custom Android applications built with the latest technologies to bring
                your ideas to life.
                </p>
                <ul>
                <li>Native & Hybrid Apps</li>
                <li>Play Store Deployment</li>
                <li>Maintenance & Support</li>
                </ul>
            </div>

            <div className="service-card">
                <div className="icon">🌐</div>
                <h3>Web Development</h3>
                <p>
                    Responsive and scalable web applications tailored to your business
                    needs.
                </p>
                <ul>
                    <li>Responsive Design</li>
                    <li>E-commerce Solutions</li>
                    <li>Progressive Web Apps</li>
                </ul>
                </div>

                <div className="service-card">
                <div className="icon">🎨</div>
                <h3>UI/UX Development</h3>
                <p>
                    Beautiful, intuitive user interfaces that enhance user experience and
                    engagement.
                </p>
                <ul>
                    <li>User Research</li>
                    <li>Wireframing</li>
                    <li>Brand Identity</li>
                </ul>
                </div>

            </div>
        </section>

        
    );
}


export default Services;