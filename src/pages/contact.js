import { useState } from "react"; // Import useState hook from React to manage state in this component
import { Link } from "react-router-dom"; // Import Link from react-router-dom for client-side routing

export default function Contact() {
  // Define a functional component called "Contact"
  const [alertMessage, setAlertMessage] = useState(""); // Declare a state variable "alertMessage" with an initial empty string

  // Function to handle the form submission event
  const handleSubmit = (event) => {
    event.preventDefault(); // Prevent the default behavior of form submission (which reloads the page)
    // Set the alert message to notify the user that the message was sent successfully
    setAlertMessage(
      "Your message has been sent successfully! we will respond you as soon as possible."
    );
    event.target.reset(); // Reset the form fields after submission
    // After 4 seconds (4000 milliseconds), clear the alert message
    setTimeout(() => setAlertMessage(""), 4000);
  };

  // The return statement defines the component's UI using JSX
  return (
    <main className="container py-5 position-relative">
      {/* Main container with Bootstrap classes for padding and relative positioning */}
      <div className="contact-box">
        {/* Container for all contact related content */}
        <p className="display-3 text-wrap text-center my-header">
          {/* Main heading styled with Bootstrap and custom classes */}
          Contact Customer Service
        </p>

        <p style={{ fontSize: "20px" }}>
          {/* Paragraph with increased font size for better readability */}
          Have a question? We`re here to help! Our friendly and knowledgeable
          Advisors want to make sure you have the best experience possible.
          Reach us via phone, email, or by filling out the{" "}
          <a
            href="#contactForm"
            style={{ textDecoration: "none", color: "black" }}
          >
            form
          </a>
          .
          {/* "form" link navigates to the form section identified by the id "contactForm" */}
        </p>
        <ol className="list-unstyled ps-1">
          {/* Ordered list without default styling to display operating hours */}
          <li>
            <span className="square"></span>
            {/* Custom styled square bullet */}
            Monday - Saturday - 9:00 AM to 8:00 PM
          </li>
          <li>
            <span className="square"></span>
            Sunday - Closed
          </li>
        </ol>
        <p>
          {/* Paragraph with a link to the FAQs page for more information */}
          Please also refer to our <Link to="/FAQs">FAQs</Link> page for immediate answers to commonly asked questions.
        </p>
        <p>
          {/* Paragraph explaining that order processing might be delayed due to high order volume */}
          Please note that due to higher-than-usual order volume, your order may incur longer warehouse processing times and/or shipping delays. We appreciate your patience.
        </p>

        <div className="contact-item mt-4">
          {/* Container for email contact information with a top margin */}
          <h4>EMAIL US:</h4>
          <a href="mailto:sepideh.golshani@gmail.com">
            sepideh.golshani@gmail.com
          </a>
          {/* Email link that opens the default email client */}
        </div>

        <div className="contact-item">
          {/* Container for phone contact information */}
          <h4>CALL US:</h4>
          <a
            href="https://wa.me/905523716120"
            target="_blank"
            rel="noopener noreferrer"
          >
            +905523716120
          </a>
          {/* Link to call via WhatsApp; opens in a new tab */}
        </div>

        <div className="contact-item">
          {/* Container for text messaging contact information */}
          <h4>TEXT US:</h4>
          <a
            href="https://wa.me/905523716120?text=Hello%20I%20have%20a%20question!"
            target="_blank"
            rel="noopener noreferrer"
          >
            +905523716120
          </a>
          {/* Link to text via WhatsApp with a pre-filled message; opens in a new tab */}
        </div>

        <div className="contact-item">
          {/* Container for the contact form */}
          <h4 className="mb-3 mt-5" id="contactForm">
            {/* Heading for the form section with margins */}
            Fill the Form and Send
          </h4>
          <form
            id="contactForm"
            onSubmit={handleSubmit} // Attach the handleSubmit function to the form's onSubmit event
            style={{ maxWidth: "400px", position: "relative" }} // Inline styling: maximum width and relative positioning for form container
          >
            {alertMessage && (
              // Conditionally render the alert box only if alertMessage is not empty
              <div
                id="alertBox"
                className="alert alert-success position-absolute top-50 start-50 translate-middle p-3 rounded"
                style={{ width: "200px", textAlign: "center" }}
              >
                {alertMessage} {/* Display the alert message */}
              </div>
            )}
            <div className="mb-3">
              {/* Form group for the Name field with bottom margin */}
              <label htmlFor="name" className="form-label">
                Your Name
              </label>
              <input
                type="text"
                className="form-control"
                id="name"
                name="name"
                required
              />
              {/* Input field for user's name */}
            </div>
            <div className="mb-3">
              {/* Form group for the Email field */}
              <label htmlFor="email" className="form-label">
                Your Email
              </label>
              <input
                type="email"
                className="form-control"
                id="email"
                name="email"
                required
              />
              {/* Input field for user's email */}
            </div>
            <div className="mb-3">
              {/* Form group for the Message field */}
              <label htmlFor="message" className="form-label">
                Your Message
              </label>
              <textarea
                className="form-control"
                id="message"
                name="message"
                rows="4"
                required
              ></textarea>
              {/* Textarea for user's message */}
            </div>
            <button type="submit" className="btn btn-primary mb-3">
              Send Message
            </button>
            {/* Submit button to send the form */}
          </form>
        </div>

        <p>
          {/* Final note regarding customer service hours on official holidays */}
          Customer Service may be closed or have reduced hours on official holidays.
        </p>
      </div>
    </main>
  );
}
