import React from 'react';

const GradientText = ({ children }) => (
  <span className="bg-gradient-to-r from-sky-400 to-indigo-400 bg-clip-text text-transparent">
    {children}
  </span>
);

const Contact = () => (
    <section id="contact" className="text-center reveal">
        <h2 className="text-3xl font-bold mb-4 text-white tracking-tighter">
            Let's <GradientText>Connect</GradientText>
        </h2>
        <p className="text-lg text-slate-400 mb-6 max-w-lg mx-auto">
            I'm actively seeking internship roles and am excited to bring my skills to a forward-thinking team. Please feel free to get in touch.
        </p>
        <a href="mailto:loudsdilexsan4@gmail.com" className="inline-block bg-sky-600 text-white font-bold text-lg px-8 py-4 rounded-md hover:bg-sky-700 transition shadow-lg hover:shadow-sky-500/40">
            loudsdilexsan4@gmail.com
        </a>
    </section>
);

export default Contact;