function Innovation() {
    return(
        <section className="innovation-section">
            <h2>Open Source & Innovation Projects</h2>
            <p className="subtitle">
                Explore our contributions to AI, automation, and educational technology
            </p>

            <div className="innovation-grid">
                {/* 1. DeepFake Detection */}
                <div className="innovation-card purple">
                <div className="icon">🤖</div>
                <h3>DeepFake Detection</h3>
                <span className="sub">AI/ML Summer Internship Project</span>
                <div className="tags">
                    <span className="tag">AI/ML</span>
                    <span className="tag alt">Jupyter</span>
                </div>
                <p>
                    Advanced deep learning model for detecting manipulated media using
                    computer vision and neural networks. Summer internship research project.
                </p>
                <a href="#" className="btn-github btn green">View on GitHub →</a>
                </div>

                {/* 2. NooBot */}
                <div className="innovation-card green">
                <div className="icon">🧠</div>
                <h3>NooBot</h3>
                <span className="sub">Intelligent Python Automation Bot</span>
                <div className="tags">
                    <span className="tag">Python</span>
                    <span className="tag alt">Automation</span>
                </div>
                <p>
                    Smart automation bot built with Python for task scheduling, data
                    processing, and intelligent workflow automation.
                </p>
                <a href="#" className="btn-github btn blue">View on GitHub →</a>
                </div>

                {/* 3. EduTools */}
                <div className="innovation-card pink">
                <div className="icon">📚</div>
                <h3>EduTools</h3>
                <span className="sub">Educational Web Platform</span>
                <div className="tags">
                    <span className="tag">HTML/CSS</span>
                    <span className="tag alt">Education</span>
                </div>
                <p>
                    Collection of educational tools and utilities for students and teachers.
                    Interactive learning resources and study aids.
                </p>
                <a href="#" className="btn-github btn green">View on GitHub →</a>
                </div>

                {/* 4. DialogFlow Chatbot */}
                <div className="innovation-card sky">
                <div className="icon">💬</div>
                <h3>DialogFlow Chatbot</h3>
                <span className="sub">Conversational AI Assistant</span>
                <div className="tags">
                    <span className="tag">DialogFlow</span>
                    <span className="tag alt">NLP</span>
                </div>
                <p>
                    Intelligent chatbot using Google's DialogFlow ES for natural language
                    processing and automated customer support.
                </p>
                <a href="#" className="btn-github btn blue">View on GitHub →</a>
                </div>
            </div>
        </section>
    );
}


export default Innovation;