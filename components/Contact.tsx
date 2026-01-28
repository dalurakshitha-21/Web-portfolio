import React, { useState } from 'react';

export const Contact: React.FC = () => {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  // ------------------ FORM SUBMIT (FORMSPREE) ------------------
  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);

    try {
      const response = await fetch('https://formspree.io/f/xeegbvzv', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setFormSubmitted(true);
        setFormData({ name: '', email: '', subject: '', message: '' });
        setTimeout(() => setFormSubmitted(false), 5000);
      } else {
        alert('Submission failed. Please try again.');
      }
    } catch (error) {
      alert('Network error. Please try again later.');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section className="relative min-h-screen pt-32 pb-20 px-4 bg-grid-pattern overflow-hidden">
      <div className="container mx-auto max-w-6xl relative z-10">
        {/* HEADER */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight font-display">
            Let's Build <span className="text-primary">Something Great</span>
          </h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto text-lg">
            Aspiring software developer ready to bring innovative ideas to life.
            Reach out for collaborations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* LEFT COLUMN */}
          <div className="lg:col-span-4 space-y-6">
            {/* EMAIL */}
            <div className="glass-card p-6 rounded-2xl shadow-md bg-white/70 dark:bg-slate-900/60">
              <h3 className="text-sm font-semibold uppercase text-slate-400 mb-2">
                Email Me
              </h3>
              <p className="text-lg font-medium break-all">
                dalurakshithaworks@gmail.com
              </p>
            </div>

            {/* LOCATION */}
            <div className="glass-card p-6 rounded-2xl shadow-md bg-white/70 dark:bg-slate-900/60 group hover:-translate-y-1 transition-all">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors">
                <span className="material-symbols-outlined">location_on</span>
              </div>

              <h3 className="text-sm font-semibold uppercase text-slate-400 mb-1">
                Location
              </h3>
              <p className="text-lg font-medium">Bangalore, India</p>
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="lg:col-span-8">
            <div className="glass-card p-8 md:p-10 rounded-3xl bg-white/80 dark:bg-slate-900/70 backdrop-blur-xl shadow-xl">
              {formSubmitted ? (
                <div className="text-center py-20">
                  <div className="w-20 h-20 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                    <span className="material-symbols-outlined text-5xl">
                      check_circle
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold">Message Sent!</h3>
                  <p className="text-slate-500">
                    I’ll get back to you as soon as possible.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-6">
                  <input type="hidden" name="_subject" value="New Portfolio Contact" />
                  <input type="hidden" name="_template" value="table" />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <input
                      required
                      type="text"
                      placeholder="Full Name"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="w-full bg-slate-100/70 dark:bg-slate-800/60 rounded-xl px-4 py-3 text-sm outline-none border border-transparent focus:border-primary focus:ring-2 focus:ring-primary/30 transition-all placeholder:text-slate-400"
                    />

                    <input
                      required
                      type="email"
                      placeholder="Email Address"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full bg-slate-100/70 dark:bg-slate-800/60 rounded-xl px-4 py-3 text-sm outline-none border border-transparent focus:border-primary focus:ring-2 focus:ring-primary/30 transition-all placeholder:text-slate-400"
                    />
                  </div>

                  <input
                    type="text"
                    placeholder="Subject"
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({ ...formData, subject: e.target.value })
                    }
                    className="w-full bg-slate-100/70 dark:bg-slate-800/60 rounded-xl px-4 py-3 text-sm outline-none border border-transparent focus:border-primary focus:ring-2 focus:ring-primary/30 transition-all"
                  />

                  <textarea
                    required
                    rows={5}
                    placeholder="Tell me about your project..."
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="w-full bg-slate-100/70 dark:bg-slate-800/60 rounded-xl px-4 py-3 text-sm outline-none resize-none border border-transparent focus:border-primary focus:ring-2 focus:ring-primary/30 transition-all"
                  />

                  <button
                    type="submit"
                    disabled={isSending}
                    className="bg-primary text-white px-8 py-3 rounded-xl font-semibold flex items-center gap-2 hover:scale-[1.02] active:scale-95 transition-transform"
                  >
                    {isSending ? 'Sending...' : 'Send Message'}
                    <span className="material-symbols-outlined text-sm">
                      arrow_forward
                    </span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
