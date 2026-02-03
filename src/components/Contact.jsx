import { useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import { styles } from "../styles";
import { EarthCanvas } from "./canvas";
import { SectionWrapper } from "../hoc";
import { slideIn } from "../Utils/motion";

const Contact = () => {
  const formRef = useRef();
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState({ 
    show: false, 
    type: "", 
    message: "" 
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validation
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setNotification({
        show: true,
        type: "error",
        message: "Please fill all fields"
      });
      setTimeout(() => setNotification({ show: false, type: "", message: "" }), 3000);
      return;
    }

    setLoading(true);
    setNotification({ show: false, type: "", message: "" });

    // EmailJS parameters - Replace with your actual IDs
    const serviceId = "YOUR_SERVICE_ID"; // Replace with your Service ID
    const templateId = "YOUR_TEMPLATE_ID"; // Replace with your Template ID
    const publicKey = "YOUR_PUBLIC_KEY"; // Replace with your Public Key

    // Store email before clearing form
    const userEmail = form.email;

    // Template parameters
    const templateParams = {
      to_email: form.email,
      from_name: form.name,
      from_email: form.email,
      message: form.message,
    };

    emailjs
      .send(serviceId, templateId, templateParams, publicKey)
      .then(
        (response) => {
          console.log("SUCCESS!", response.status, response.text);
          
          // Clear form first
          setForm({ name: "", email: "", message: "" });
          setLoading(false);
          
          // Show success message
          setNotification({
            show: true,
            type: "success",
            message: `Message sent successfully to ${userEmail}!`
          });
          
          // Clear notification after 5 seconds
          setTimeout(() => {
            setNotification({ show: false, type: "", message: "" });
          }, 5000);
        },
        (error) => {
          console.log("FAILED...", error);
          setLoading(false);
          
          // Show error message
          setNotification({
            show: true,
            type: "error",
            message: "Failed to send. Please check your email address and try again."
          });
          
          // Clear error after 5 seconds
          setTimeout(() => {
            setNotification({ show: false, type: "", message: "" });
          }, 5000);
        }
      );
  };

  return (
    <div className="flex flex-col-reverse xl:flex-row items-center gap-16 overflow-hidden">
      
      {/* 🌍 EARTH LEFT */}
      <motion.div
        variants={slideIn("left", "tween", 0.2, 1)}
        className="xl:w-[50%] w-full h-[300px] xl:h-[520px] flex items-center justify-center"
      >
        <EarthCanvas />
      </motion.div>

      {/* 📩 CONTACT RIGHT */}
      <motion.div
        variants={slideIn("right", "tween", 0.2, 1)}
        className="w-full xl:w-[500px] bg-black-100 p-8 rounded-2xl shadow-xl h-160 leading-[50px] relative kk"
      >
        {/* Notification */}
        {notification.show && (
          <div className={`mb-4 p-3 rounded-md  ${
            notification.type === "success" 
              ? "bg-green-900/30 border border-green-500 text-green-300" 
              : "bg-red-900/30 border border-red-500 text-red-300"
          }`}>
            <p>{notification.message}</p>
          </div>
        )}

        <p className={`${styles.sectionSubText} ll`}>Send message to your email</p>
        <h3 className={`${styles.sectionHeadText} ll`}>Contact</h3>

        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="mt-6 flex flex-col gap-5 ll"
        >
          <label className="flex flex-col">
            <span className="text-white mb-1 ll">Your Name</span>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="What's your name?"
              className="bg-tertiary py-3 px-5 h-14 text-white placeholder:text-secondary outline-none rounded-lg"
              required
            />
          </label>

          <label className="flex flex-col">
            <span className="text-white mb-1">Your Email</span>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter your email address"
              className="bg-tertiary py-3 px-5 h-14 text-white placeholder:text-secondary outline-none rounded-lg"
              required
            />
          </label>

          <label className="flex flex-col">
            <span className="text-white mb-1">Your Message</span>
            <textarea
              rows={5}
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Write your message here"
              className="bg-tertiary py-3 px-5 h-40 w-full text-white placeholder:text-secondary outline-none resize-none rounded-lg"
              required
            />
          </label>

          <button
            type="submit"
            disabled={loading}
            className="mt-2 bg-tertiary py-3 px-8 w-full rounded-2xl text-white font-bold shadow-md shadow-primary hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Sending..." : `Send to ${form.email || "your email"}`}
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default SectionWrapper(Contact, "contact");