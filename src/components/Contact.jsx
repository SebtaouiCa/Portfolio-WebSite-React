import { useRef, useState } from "react";
import { motion } from "framer-motion";
const API_URL = import.meta.env.VITE_API_URL;



export default function Contact() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        message: "",
    });

    const nameRef = useRef(null);
    const emailRef = useRef(null);
    const messageRef = useRef(null);
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState(null); 
    // status = { type: "success" | "error", text: string }

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const validate = () => {
        if (form.name.trim().length < 2) {
            nameRef.current.focus();
        return "Please enter your full name.";
        }

        if (!/\S+@\S+\.\S+/.test(form.email)) {
            emailRef.current.focus();
        return "Please enter a valid email address.";
        }

        if (form.message.trim().length < 10) {
            messageRef.current.focus();
        return "Message must be at least 10 characters.";
        }

        return null;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const error = validate();
        if (error) {
        setStatus({ type: "error", text: error });
        return;
        }

        setLoading(true);
        setStatus(null);

        try {
            const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(form),
            });

            const data = await response.json();

            if (data.success) {
                setStatus({
                    type: "success",
                    text: "Your message has been sent successfully!",
                });
                setForm({ name: "", email: "", message: "" });
            } else {
                setStatus({
                    type: "error",
                    text: data.message || "Failed to send message",
                });
            }
        } catch (err) {
            setStatus({
                type: "error",
                text: "Server error. Please try again later.",
            });
        } finally {
            setLoading(false);
        }
    };

  return (
    <motion.section 
    
      initial={{ opacity: 0, y:50 }}
      whileInView={{ opacity: 1, y: 0  }}
      viewport={{ once: true }}
      transition={{ duration:1.5 }}

    className="contact-section" id="contact">
      <div className="contact-container">
        <div className="contact-header">
          <h5 className="underline-title">Contact</h5>
          <div  className="spacer-15"></div>
          <p>
            Interested in working together or have a question?
            <br />
            Feel free to send me a message.
          </p>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
                <input
                type="text"
                name="name"
                ref={nameRef}
                placeholder="Your Name"
                value={form.name}
                onChange={handleChange}
                />
            </div>

            <div className="form-group">
                <input
                type="email"
                name="email"
                ref={emailRef}
                placeholder="Your Email"
                value={form.email}
                onChange={handleChange}
                />
            </div>

            <div className="form-group">
                <textarea
                name="message"
                ref={messageRef}
                placeholder="Your Message"
                rows="5"
                value={form.message}
                onChange={handleChange}
                ></textarea>
            </div>
            
            {status && (
                <>
                    <div className={`form-status ${status.type}`}>
                    {status.text}
                    </div>
                    <div  className="spacer-15"></div>
                </>
            )}

            <motion.button 
                whileHover={{ y: -3}}
                whileTap={{ scale: 1.1 }}
                type="submit" className="btn-submit" disabled={loading}>
                {loading ? "Sending..." : "Send Message"}
            </motion.button>

           
        </form>
      </div>
    </motion.section>
  );
}
