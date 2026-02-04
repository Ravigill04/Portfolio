import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";


function Contact() {
  const form = useRef();

  
  const [isSending, setIsSending] = useState(false);

  
  const sendEmail = (e) => {
    e.preventDefault();
    setIsSending(true);

    emailjs
      .sendForm(
            "service_01vyjwt", // ✅ SERVICE ID
           "template_qd354dh", // ✅ TEMPLATE ID
        form.current,
           "Cv4FPiCnBczM1Kcp9" // ✅ PUBLIC KEY
      )
      .then(
        () => {
          alert("Message sent successfully ✅");
          form.current.reset();
          setIsSending(false);
        },
        (error) => {
          alert("Failed to send message ❌");
          console.error(error);
          setIsSending(false);
        }
      );
  };

  return (
    <div name = "Contact" className="max-w-screen-2xl container mx-auto px-4 md:px-20 my-16">
      <h1 className="text-3xl font-bold mb-4">Contact me</h1>
      <span>Please fill out the form below to contact me</span>

      <div className="flex flex-col items-center justify-center mt-5">
        <form
          ref={form}
          onSubmit={sendEmail}
          className="bg-slate-200 w-96 px-8 py-6 rounded-xl"
        >
          <h1 className="text-xl font-semibold mb-4">Send Your Message</h1>

          <div className="flex flex-col mb-4">
            <label className="text-gray-700">Full Name</label>
            <input
              name="name"
              type="text"
              required
              className="shadow rounded-lg border py-2 px-3"
              placeholder="Enter your fullname"
            />
          </div>
            <div className="flex flex-col mb-4">
            <label className="text-gray-700">Contact Number</label>
            <input
              name="contactNumber"
              type="text"
              required
              className="shadow rounded-lg border py-2 px-3"
              placeholder="Enter your Contact Number"
            />
          </div>

          <div className="flex flex-col mb-4">
            <label className="text-gray-700">Email Address</label>
            <input
              name="email"
              type="email"
              required
              className="shadow rounded-lg border py-2 px-3"
              placeholder="Enter your email"
            />
          </div>

          <div className="flex flex-col mb-4">
            <label className="text-gray-700">Message</label>
            <textarea
              name="message"
              required
              className="shadow rounded-lg border py-2 px-3"
              placeholder="Enter your message"
            />
          </div>

          <button
            type="submit"
            disabled={isSending}
            className="bg-black text-white rounded-xl px-4 py-2 hover:bg-slate-700 duration-300"
          >
            {isSending ? "Sending..." : "Send"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Contact;

