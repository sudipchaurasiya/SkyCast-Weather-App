function About() {
  return (
    <main className="content-page">
      <section className="page-heading">
        <p className="eyebrow">GET TO KNOW US</p>
        <h1>About SkyCast</h1>
        <p>
          A simple and reliable way to explore current weather
          conditions around the world.
        </p>
      </section>

      <section className="info-card">
        <h2>Our Project</h2>
        <p>
          SkyCast is a multi-page weather application developed
          using React. I created this application to make weather
          information easy to access. Users can select different
          cities and view their current temperature, humidity,
          and weather conditions.
        </p>
      </section>

      <section className="info-card">
        <h2>Technologies Used</h2>

        <div className="technology-list">
          <div className="technology-item">
            <strong>React.js</strong>
            <span>Building the user interface</span>
          </div>

          <div className="technology-item">
            <strong>React Router</strong>
            <span>Managing page navigation</span>
          </div>

          <div className="technology-item">
            <strong>JavaScript</strong>
            <span>Handling application logic</span>
          </div>

          <div className="technology-item">
            <strong>Open-Meteo API</strong>
            <span>Retrieving weather information</span>
          </div>

          <div className="technology-item">
            <strong>Local Storage</strong>
            <span>Saving user preferences</span>
          </div>

          <div className="technology-item">
            <strong>CSS3</strong>
            <span>Responsive application design</span>
          </div>
        </div>
      </section>

      <section className="info-card">
        <h2>Our Goal</h2>
        <p>
          My goal is to provide a clean and user-friendly
          application that helps people check weather
          information from different parts of the world.
        </p>
      </section>
    </main>
  );
}

export default About;
