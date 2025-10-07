function About() {
  return (
    <section className="about-section py-5">
      <div className="container">
        <h2 className="fw-bold mb-4 text-center">About Me</h2>
        <div className="row align-items-center">
          <div className="col-md-6">
            <img
              src="https://via.placeholder.com/400x300"
              alt="profile"
              className="img-fluid rounded shadow-sm"
            />
          </div>
          <div className="col-md-6 mt-4 mt-md-0">
            <p>
              I’m a React developer skilled in building fast, responsive, and
              modern web applications. I love exploring new technologies and
              transforming ideas into functional user interfaces.
            </p>
            <p>
              I have experience with HTML, CSS, JavaScript, React, and backend
              integration using Node.js and Python.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;

