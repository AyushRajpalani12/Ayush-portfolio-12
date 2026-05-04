import React, { useState } from "react";
import toast from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  Share2,
  Code2,
  Phone,
  MapPin,
  Send,
  CheckCircle,
  Loader2,
  ArrowRight
} from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const accessKey = "bea4cf5e-df44-4fc7-a65e-0a68d8c61e22"; 

    const data = {
      ...formData,
      access_key: accessKey,
      subject: `New Message from ${formData.name}`,
      from_name: "Ayush Portfolio",
      replyto: formData.email, 
    };

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (result.success) {
        setSubmitted(true);
        toast.success("Message received. I'll be in touch!", {
          style: {
            borderRadius: "15px",
            background: "#ffffff",
            color: "#0f172a",
            border: "1px solid #e2e8f0",
            fontWeight: "bold"
          },
        });
        setFormData({ name: "", email: "", message: "" });
      } else {
        throw new Error(result.message || "Failed to send message");
      }
    } catch (err) {
      console.error("Form Error:", err);
      toast.error("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "rajpalaniayush72@gmail.com",
      link: "mailto:rajpalaniayush72@gmail.com",
    },
    {
      icon: Phone,
      label: "Direct",
      value: "+91-8385973582",
      link: "tel:+918385973582",
    },
    { icon: MapPin, label: "Studio", value: "Jaipur, Rajasthan", link: null },
  ];

  const socialLinks = [
    {
      icon: Share2,
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/ayush-rajpalani-aa3b33231",
      color: "hover:text-blue-600",
    },
    {
      icon: Code2,
      name: "GitHub",
      url: "https://github.com/ayush-rajpalani",
      color: "hover:text-slate-900",
    },
  ];

  return (
    <section
      id="contact"
      className="relative w-full py-32 bg-background overflow-hidden transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="space-y-4 text-center md:text-left">
            <h2 className="text-3xl md:text-6xl font-black tracking-tighter text-foreground">
              Let's <br className="hidden md:block" />
              <span className="text-gradient">Connect.</span>
            </h2>
            <div className="w-16 md:w-24 h-1 bg-blue-600 rounded-full mx-auto md:mx-0"></div>
          </div>
          <p className="text-muted max-w-md font-bold uppercase tracking-widest text-[10px] md:text-xs leading-relaxed text-center md:text-left px-4">
            Interested in working together or just want to say hi? My inbox is always open.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 md:gap-16 items-start px-4 md:px-0">
          {/* Contact Details */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 space-y-8 md:space-y-12 w-full"
          >
            <div className="space-y-6 md:space-y-8">
              {contactInfo.map((item, idx) => (
                <div key={idx} className="flex items-center gap-4 md:gap-6 group">
                  <div className="w-12 h-12 md:w-16 md:h-16 bg-card rounded-xl md:rounded-2xl flex items-center justify-center border border-border group-hover:border-blue-200 group-hover:bg-background group-hover:shadow-lg transition-all duration-500 flex-shrink-0">
                    <item.icon className="w-5 h-5 md:w-6 md:h-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-[8px] md:text-[10px] text-muted font-black uppercase tracking-[0.2em] mb-1">
                      {item.label}
                    </p>
                    {item.link ? (
                      <a
                        href={item.link}
                        className="text-lg md:text-xl font-black text-foreground hover:text-blue-600 transition-colors break-all"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-lg md:text-xl font-black text-foreground">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="p-8 md:p-10 bg-card border border-border rounded-2xl md:rounded-[2rem] space-y-6 md:space-y-8">
              <h3 className="text-xl md:text-2xl font-black text-foreground">Digital Footprint</h3>
              <div className="flex gap-3 md:gap-4">
                {socialLinks.map((social, idx) => (
                  <a
                    key={idx}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-12 h-12 md:w-14 md:h-14 bg-background border border-border rounded-xl md:rounded-2xl flex items-center justify-center transition-all hover:scale-110 hover:shadow-xl hover:border-blue-200 ${social.color}`}
                  >
                    <social.icon className="w-5 h-5 md:w-6 md:h-6" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 w-full"
          >
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-500/10 to-indigo-500/10 rounded-2xl md:rounded-[2.5rem] blur opacity-25 group-hover:opacity-100 transition duration-1000"></div>
              <div className="relative p-6 md:p-12 bg-card border border-border rounded-2xl md:rounded-[2.5rem] shadow-sm transition-colors duration-300">
                <AnimatePresence mode="wait">
                  {!submitted ? (
                    <motion.form
                      key="form"
                      initial={{ opacity: 1 }}
                      exit={{ opacity: 0, y: -20 }}
                      onSubmit={handleSubmit}
                      className="space-y-6 md:space-y-8"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                        <div className="space-y-2 md:space-y-3">
                          <label className="text-[8px] md:text-[10px] font-black text-muted uppercase tracking-[0.2em] ml-1">
                            Your Name
                          </label>
                          <input
                            required
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="John Doe"
                            className="w-full h-14 md:h-16 bg-background border border-border rounded-xl md:rounded-2xl px-5 md:px-6 text-sm md:text-base text-foreground placeholder-muted/50 focus:outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-600/5 transition-all font-medium"
                          />
                        </div>
                        <div className="space-y-2 md:space-y-3">
                          <label className="text-[8px] md:text-[10px] font-black text-muted uppercase tracking-[0.2em] ml-1">
                            Email Address
                          </label>
                          <input
                            required
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="john@example.com"
                            className="w-full h-14 md:h-16 bg-background border border-border rounded-xl md:rounded-2xl px-5 md:px-6 text-sm md:text-base text-foreground placeholder-muted/50 focus:outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-600/5 transition-all font-medium"
                          />
                        </div>
                      </div>
                      <div className="space-y-2 md:space-y-3">
                        <label className="text-[8px] md:text-[10px] font-black text-muted uppercase tracking-[0.2em] ml-1">
                          Message
                        </label>
                        <textarea
                          required
                          name="message"
                          rows="5"
                          value={formData.message}
                          onChange={handleChange}
                          placeholder="What's on your mind?"
                          className="w-full bg-background border border-border rounded-xl md:rounded-2xl px-5 md:px-6 py-4 md:py-5 text-sm md:text-base text-foreground placeholder-muted/50 focus:outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-600/5 transition-all font-medium resize-none"
                        ></textarea>
                      </div>

                      <button
                        disabled={loading}
                        type="submit"
                        className="w-full h-16 md:h-20 bg-foreground text-background hover:bg-blue-600 hover:text-white rounded-xl md:rounded-2xl font-black text-[10px] md:text-xs uppercase tracking-[0.2em] md:tracking-[0.3em] transition-all flex items-center justify-center gap-3 md:gap-4 shadow-xl shadow-foreground/5 disabled:opacity-50 group/send"
                      >
                        {loading ? (
                          <Loader2 className="w-5 h-5 md:w-6 md:h-6 animate-spin" />
                        ) : (
                          <>
                            <span>Dispatch Message</span>
                            <ArrowRight className="w-4 h-4 md:w-5 md:h-5 group-hover/send:translate-x-2 transition-transform" />
                          </>
                        )}
                      </button>
                    </motion.form>
                  ) : (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-8 md:py-12 space-y-6 md:space-y-8"
                    >
                      <div className="w-20 h-20 md:w-24 md:h-24 bg-green-500/10 rounded-full flex items-center justify-center mx-auto border border-green-500/20">
                        <CheckCircle className="w-8 h-8 md:w-10 md:h-10 text-green-500" />
                      </div>
                      <div className="space-y-3 md:space-y-4">
                        <h3 className="text-2xl md:text-4xl font-black text-foreground">Sent Successfully</h3>
                        <p className="text-muted text-base md:text-lg font-medium max-w-xs mx-auto">
                          Thank you for reaching out. I'll get back to you shortly.
                        </p>
                      </div>
                      <button
                        onClick={() => setSubmitted(false)}
                        className="text-blue-600 dark:text-blue-400 font-black uppercase tracking-widest text-[10px] md:text-xs hover:text-foreground transition-colors"
                      >
                        Send another message
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Professional Footer */}
      <div className="max-w-7xl mx-auto px-6 mt-32 pt-12 border-t border-border flex flex-col md:flex-row justify-between items-center gap-8 relative z-10">
        <p className="text-[10px] font-black text-muted uppercase tracking-[0.3em]">
          © {new Date().getFullYear()} Ayush Rajpalani. All Rights Reserved.
        </p>
        <div className="flex gap-12">
          <span className="text-[10px] font-black text-muted uppercase tracking-[0.3em] hover:text-blue-600 transition-colors cursor-pointer">Privacy</span>
          <span className="text-[10px] font-black text-muted uppercase tracking-[0.3em] hover:text-blue-600 transition-colors cursor-pointer">Terms</span>
        </div>
      </div>
    </section>
  );
};

export default Contact;
