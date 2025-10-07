function Contact() {
  return (
    <section className="contact-section py-5 bg-light">
      <div className="container">
        <h2 className="fw-bold mb-4 text-center">Contact Me</h2>
        <form className="mx-auto" style={{ maxWidth: "600px" }}>
          <div className="mb-3">
            <label className="form-label fw-semibold">Name</label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter your name"
            />
          </div>
          <div className="mb-3">
            <label className="form-label fw-semibold">Email</label>
            <input
              type="email"
              className="form-control"
              placeholder="Enter your email"
            />
          </div>
          <div className="mb-3">
            <label className="form-label fw-semibold">Message</label>
            <textarea
              className="form-control"
              rows="4"
              placeholder="Write your message"
            ></textarea>
          </div>
          <div className="text-center">
            <button type="submit" className="btn btn-dark px-4 py-2">
              Send Message
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

export default Contact;
