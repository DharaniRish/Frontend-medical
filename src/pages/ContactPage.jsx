const ContactPage = () => (
  <div className="container-shell py-12">
    <div className="grid gap-8 lg:grid-cols-[0.95fr,1.05fr]">
      <div className="glass-panel p-8">
        <p className="text-sm font-semibold uppercase tracking-[0.28em] text-sky-700">Contact</p>
        <h1 className="mt-3 text-4xl font-bold text-slate-950">Ware here to help with every order</h1>
        <div className="mt-8 space-y-4 text-sm leading-7 text-slate-600">
          <p>Email: support@medicalshop.com</p>
          <p>Phone: +91 90000 11111</p>
          <p>Address: 22 Health Avenue, Hyderabad, India</p>
          <p>Hours: Monday to Saturday, 8:00 AM to 8:00 PM</p>
        </div>
      </div>
      <form className="card-panel p-8">
        <h2 className="text-2xl font-bold text-slate-950">Send a message</h2>
        <div className="mt-6 space-y-4">
          <input className="input-field" placeholder="Your name" />
          <input className="input-field" type="email" placeholder="Email address" />
          <textarea className="input-field min-h-40 resize-none" placeholder="How can we help?" />
          <button type="button" className="button-primary">Send message</button>
        </div>
      </form>
    </div>
  </div>
);

export default ContactPage;
