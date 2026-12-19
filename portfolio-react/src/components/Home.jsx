import profileImage from "../assets/profile.png";


function Home() {

    return (
        <section id="home">
            <img src={profileImage} alt="Profile" className="profile-image" />  
            <h1>Dominick Reyes</h1>

            <p>
                Computer Science student interested in
                software development, C++, Python,
                web development, and game development.
                
            </p>
            <div className="social-links">

                {/* LINKEDIN BUTTON */}
                <a
                    href="https://www.linkedin.com/in/dominickalexanderreyes"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-button linkedin-button"
                >
                    LinkedIn
                </a>

                {/* GITHUB BUTTON */}
                <a
                    href="https://github.com/DReyesGit123"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-button github-button"
                >
                    GitHub
                </a>

            </div>
            
        </section>
    );

}

export default Home;