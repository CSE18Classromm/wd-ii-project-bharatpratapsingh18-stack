import React from "react";
import "./App.css";

function App() {
  const citizens = [
    { id: "001", name: "Rahul Sharma", zone: "North", status: "Active" },
    { id: "002", name: "Anita Singh", zone: "East", status: "Active" },
    { id: "003", name: "Mohit Verma", zone: "South", status: "Inactive" },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message Submitted Successfully!");
  };

  return (
    <div>
      <header>
        <h1>SMART CITY MANAGEMENT SYSTEM</h1>
        <nav>
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#dashboard">Dashboard</a>
          <a href="#citizens">Citizens</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section id="home" className="hero">
        <h2>Building a Smarter City</h2>
        <p>
          Integrated digital infrastructure for sustainable urban development
        </p>

        <div className="cards">
          <div className="card">
            <h3>Smart Transport</h3>
            <p>
              Intelligent traffic systems and public mobility optimization.
            </p>
          </div>

          <div className="card">
            <h3>Healthcare</h3>
            <p>
              Digital health monitoring and emergency response services.
            </p>
          </div>

          <div className="card">
            <h3>Energy</h3>
            <p>Smart grids and efficient energy utilization.</p>
          </div>
        </div>
      </section>

      <section id="services">
        <h2>City Services</h2>
        <ul>
          <li>Smart Traffic & Transport Management</li>
          <li>Healthcare Monitoring Systems</li>
          <li>Waste and Water Management</li>
          <li>Public Safety & Surveillance</li>
          <li>Digital Energy Control Systems</li>
        </ul>
      </section>

      <section id="dashboard">
        <h2>City Dashboard</h2>
        <div className="dashboard">
          <div className="panel">
            Population
            <strong>12,50,000</strong>
          </div>

          <div className="panel">
            Traffic Status
            <strong>Normal</strong>
          </div>

          <div className="panel">
            Energy Usage
            <strong>72%</strong>
          </div>

          <div className="panel">
            Security Level
            <strong>High</strong>
          </div>
        </div>
      </section>

      <section id="citizens">
        <h2>Citizen Information</h2>

        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Zone</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {citizens.map((citizen) => (
              <tr key={citizen.id}>
                <td>{citizen.id}</td>
                <td>{citizen.name}</td>
                <td>{citizen.zone}</td>
                <td>{citizen.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section id="about">
        <h2>About This Project</h2>
        <p>
          This Smart City Management System is developed as a final year B.Tech
          project to demonstrate professional frontend design using React.
        </p>
      </section>

      <section id="contact">
        <h2>Contact Us</h2>

        <form onSubmit={handleSubmit}>
          <label>Name</label>
          <input type="text" required />

          <label>Email</label>
          <input type="email" required />

          <label>Message</label>
          <textarea rows="5" required></textarea>

          <button type="submit">Submit</button>
        </form>
      </section>

      <footer>
        © 2026 Smart City Management System | Final Year B.Tech Project
      </footer>
    </div>
  );
}

export default App;