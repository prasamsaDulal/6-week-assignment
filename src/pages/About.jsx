
function About() {
  return (
    <div className="page-container">
      <h1>About WeatherApp</h1>

      <p>
        WeatherApp is a responsive weather dashboard that
        provides real-time weather information for cities
        around the world.
      </p>

      <h2>Technologies Used</h2>

      <ul className="tech-list">
        <li>React – Building user interfaces.</li>
        <li>React Router – Managing multiple pages.</li>
        <li>Axios – Fetching weather API data.</li>
        <li>OpenWeatherMap – Providing live weather information.</li>
        <li>JavaScript – Application functionality.</li>
        <li>CSS – Responsive application styling.</li>
        <li>Local Storage – Saving user preferences.</li>
      </ul>

      <h2>Project Objective</h2>

      <p>
        The main objective is to demonstrate React hooks,
        API integration, client-side routing, and persistent
        user preferences.
      </p>
    </div>
  );
}

export default About;
