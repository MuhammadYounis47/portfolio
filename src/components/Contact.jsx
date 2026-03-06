// ContactSection.jsx
import React, { useState } from "react";
import toast from "react-hot-toast";
const defaultConfig = {
  small_heading: "Get In Touch",
  main_heading: "Let's Work Together",
  description:
    "I'm currently available for freelance projects and full-time opportunities. Whether you have a project in mind or just want to connect, I'd love to hear from you.",
  email_address: "muhammadyounis3824@gmail.com",
  phone_number: "+923251228371",
  location: "Pakistan",
  button_text: "Send Message",
  background_color: "#0f172a",
  surface_color: "#1e293b",
  text_color: "#e2e8f0",
  primary_action: "#6366f1",
  secondary_action: "#94a3b8",
  font_size: 16
};

export default function ContactSection() {
  const [config] = useState(defaultConfig);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    subject: "",
    message: ""
  });
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: "" }));
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = "Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Invalid email format";
    if (!formData.subject.trim()) newErrors.subject = "Subject is required";
    if (!formData.message.trim()) newErrors.message = "Message is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async(e)=>{
    e.preventDefault();
    if(validateForm()){
      try{
        const response = await fetch('http://localhost:5000/contact',{
          method:'POST',
          headers:{
            "Content-Type":"application/json"
          },
          body:JSON.stringify(formData)
        });
        const data = await response.json();
        if(data.success){
          setIsSubmitted(true);
          setFormData({fullName:'',email:'',subject:'',message:''});
          setTimeout(()=>setIsSubmitted(false),4000);
        }else{
           toast.error(data.message || "Message could not be sent, try again later");
        }
      }catch(error){
        console.error(error);
          toast.error("Server error, try again later");
      }
    }
  }

  const {
    background_color,
    surface_color,
    text_color,
    primary_action,
    secondary_action,
    small_heading,
    main_heading,
    description,
    email_address,
    phone_number,
    location,
    button_text,
    font_size
  } = config;

  const ContactIcon = ({ children }) => (
    <div
      className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300"
      style={{ backgroundColor: `${primary_action}20` }}
    >
      {children}
    </div>
  );

  const SocialLink = ({ href, label, icon }) => (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 hover:translate-x-1"
      style={{ backgroundColor: surface_color, color: text_color }}
    >
      <div className="w-10 h-10 rounded-lg flex items-center justify-center transition-colors" style={{ backgroundColor: `${primary_action}30` }}>
        {icon}
      </div>
      <span style={{ fontSize: font_size }}>{label}</span>
      <svg className="w-4 h-4 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
      </svg>
    </a>
  );

  return (
    <section id="contact"
      className="min-h-screen w-full py-20 px-4 sm:px-6 lg:px-8 relative overflow-auto"
      style={{ backgroundColor: background_color }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <span
            className="inline-block px-4 py-2 rounded-full text-sm font-medium mb-4 tracking-wider uppercase"
            style={{ backgroundColor: `${primary_action}20`, color: primary_action, fontSize: font_size * 0.75 }}
          >
            {small_heading}
          </span>
          <h2 className="font-display font-bold mb-6" style={{ color: text_color, fontSize: font_size * 2.5 }}>
            {main_heading}
          </h2>
          <p className="max-w-2xl mx-auto leading-relaxed" style={{ color: secondary_action, fontSize: font_size * 1.125 }}>
            {description}
          </p>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            <div className="p-6 rounded-2xl" style={{ backgroundColor: surface_color }}>
              <h3 className="font-semibold mb-4" style={{ color: text_color, fontSize: font_size * 1.25 }}>
                Contact Information
              </h3>
              <p className="mb-6 leading-relaxed" style={{ color: secondary_action, fontSize: font_size }}>
                Feel free to reach out through any of these channels. I typically respond within 24 hours.
              </p>

              <div className="space-y-4">
                {/* Email */}
                <div className="flex items-center gap-4 group">
                  <ContactIcon>
                    <svg className="w-5 h-5" style={{ color: primary_action }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </ContactIcon>
                  <div>
                    <p style={{ color: secondary_action, fontSize: font_size * 0.85 }}>Email</p>
                    <p style={{ color: text_color, fontSize: font_size }} className="font-medium">{email_address}</p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-center gap-4 group">
                  <ContactIcon>
                    <svg className="w-5 h-5" style={{ color: primary_action }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </ContactIcon>
                  <div>
                    <p style={{ color: secondary_action, fontSize: font_size * 0.85 }}>Phone</p>
                    <p style={{ color: text_color, fontSize: font_size }} className="font-medium">{phone_number}</p>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-center gap-4 group">
                  <ContactIcon>
                    <svg className="w-5 h-5" style={{ color: primary_action }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </ContactIcon>
                  <div>
                    <p style={{ color: secondary_action, fontSize: font_size * 0.85 }}>Location</p>
                    <p style={{ color: text_color, fontSize: font_size }} className="font-medium">{location}</p>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="mt-6 space-y-3">
                <h4 className="font-medium mb-4 px-1" style={{ color: text_color, fontSize: font_size }}>
                  Connect With Me
                </h4>
                <SocialLink
                  href="https://github.com/MuhammadYounis47"
                  label="GitHub"
                  icon={
                    <svg className="w-5 h-5" style={{ color: primary_action }} fill="currentColor" viewBox="0 0 24 24">
                      <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                    </svg>
                  }
                />
                <SocialLink
                  href="https://www.linkedin.com/in/muhammad-younis-22925b295/"
                  label="LinkedIn"
                  icon={
                    <svg className="w-5 h-5" style={{ color: primary_action }} fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                  }
                />
              </div>
            </div>
          </div>

          {/* Right Column - Form */}
          <div className="lg:col-span-3">
            <div className="p-8 rounded-2xl" style={{ backgroundColor: surface_color }}>
              <h3 className="font-semibold mb-6" style={{ color: text_color, fontSize: font_size * 1.25 }}>
                Send a Message
              </h3>

              {isSubmitted && (
                <div className="mb-6 p-4 rounded-xl flex items-center gap-3" style={{ backgroundColor: `${primary_action}20` }}>
                  <svg className="w-5 h-5" style={{ color: primary_action }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span style={{ color: primary_action, fontSize: font_size }}>
                    Message sent successfully! I'll get back to you soon.
                  </span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  {/* Full Name */}
                  <div>
                    <label htmlFor="fullName" className="block mb-2 font-medium" style={{ color: text_color, fontSize: font_size * 0.875 }}>
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="fullName"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      placeholder="John Doe"
                      className="w-full px-4 py-3 rounded-xl border-2 outline-none transition-all duration-300"
                      style={{
                        backgroundColor: background_color,
                        borderColor: errors.fullName ? "#ef4444" : `${secondary_action}30`,
                        color: text_color,
                        fontSize: font_size
                      }}
                    />
                    {errors.fullName && <p className="mt-1 text-red-400" style={{ fontSize: font_size * 0.75 }}>{errors.fullName}</p>}
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="email" className="block mb-2 font-medium" style={{ color: text_color, fontSize: font_size * 0.875 }}>
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="john@example.com"
                      className="w-full px-4 py-3 rounded-xl border-2 outline-none transition-all duration-300"
                      style={{
                        backgroundColor: background_color,
                        borderColor: errors.email ? "#ef4444" : `${secondary_action}30`,
                        color: text_color,
                        fontSize: font_size
                      }}
                    />
                    {errors.email && <p className="mt-1 text-red-400" style={{ fontSize: font_size * 0.75 }}>{errors.email}</p>}
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label htmlFor="subject" className="block mb-2 font-medium" style={{ color: text_color, fontSize: font_size * 0.875 }}>
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    placeholder="Project Inquiry"
                    className="w-full px-4 py-3 rounded-xl border-2 outline-none transition-all duration-300"
                    style={{
                      backgroundColor: background_color,
                      borderColor: errors.subject ? "#ef4444" : `${secondary_action}30`,
                      color: text_color,
                      fontSize: font_size
                    }}
                  />
                  {errors.subject && <p className="mt-1 text-red-400" style={{ fontSize: font_size * 0.75 }}>{errors.subject}</p>}
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block mb-2 font-medium" style={{ color: text_color, fontSize: font_size * 0.875 }}>
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={5}
                    placeholder="Tell me about your project..."
                    className="w-full px-4 py-3 rounded-xl border-2 outline-none transition-all duration-300 resize-none"
                    style={{
                      backgroundColor: background_color,
                      borderColor: errors.message ? "#ef4444" : `${secondary_action}30`,
                      color: text_color,
                      fontSize: font_size
                    }}
                  />
                  {errors.message && <p className="mt-1 text-red-400" style={{ fontSize: font_size * 0.75 }}>{errors.message}</p>}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full py-4 rounded-xl font-semibold transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg flex items-center justify-center gap-2"
                  style={{
                    backgroundColor: primary_action,
                    color: "#fff",
                    fontSize: font_size,
                    boxShadow: `0 4px 14px 0 ${primary_action}40`
                  }}
                >
                  <span>{button_text}</span>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Decorative Element */}
        <div className="absolute top-20 right-10 w-72 h-72 rounded-full blur-3xl opacity-20 pointer-events-none" style={{ backgroundColor: primary_action }} />
      </div>
    </section>
  );
}
