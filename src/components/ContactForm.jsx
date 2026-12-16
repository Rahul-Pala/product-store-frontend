import { useForm } from "react-hook-form";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { MapPin, Clock, Mail, Send, IceCreamCone } from "lucide-react";

function ContactForm() {
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    },
  });

  const onSubmit = () => {
    setSuccess(true);
    reset();
  };

  const inputClass =
    "w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-raspberry/30";

  return (
    <main>
      {/* Hero Section */}
      <section className="bg-strawberry/50 px-6 py-16 lg:py-24 text-center">
        <IceCreamCone className="size-12 text-raspberry mx-auto mb-5" />

        <p className="text-raspberry uppercase tracking-widest text-sm font-semibold">
          We'd love to hear from you
        </p>

        <h1 className="font-heading text-5xl md:text-7xl font-bold mt-4">
          Get in Touch
        </h1>

        <p className="text-chocolate/70 text-lg mt-5 max-w-xl mx-auto">
          Have a question, feedback or a special request? We're always happy to
          help.
        </p>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Contact Information */}
          <div className="space-y-6">
            <div className="bg-pistachio rounded-3xl p-8">
              <MapPin className="size-8 text-chocolate mb-4" />

              <h2 className="font-heading text-2xl font-bold">Visit Us</h2>

              <p className="text-chocolate/70 mt-3">Melbourne, Victoria</p>

              <p className="text-chocolate/70">Australia</p>
            </div>

            <div className="bg-strawberry rounded-3xl p-8">
              <Clock className="size-8 text-raspberry mb-4" />

              <h2 className="font-heading text-2xl font-bold">Opening Hours</h2>

              <p className="mt-3">Monday – Thursday</p>
              <p className="text-chocolate/70">12pm – 9pm</p>

              <p className="mt-4">Friday – Sunday</p>
              <p className="text-chocolate/70">11am – 10pm</p>

              <p className="text-xs mt-4 text-chocolate/60">
                Sample opening hours
              </p>
            </div>

            <div className="bg-white border rounded-3xl p-8">
              <Mail className="size-8 text-raspberry mb-4" />

              <h2 className="font-heading text-2xl font-bold">Contact Us</h2>

              <p className="text-chocolate/70 mt-3">
                For general enquiries, catering and special events, use our
                enquiry form.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2 bg-white border rounded-3xl p-6 md:p-10">
            <h2 className="font-heading text-3xl font-bold">
              Send us a message
            </h2>

            <p className="text-chocolate/70 mt-3 mb-8">
              Fill in your details below.
            </p>

            <form
              onSubmit={handleSubmit(onSubmit)}
              className="space-y-6"
              onChange={() => setSuccess(false)}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Name */}
                <div>
                  <label htmlFor="name" className="block font-medium mb-2">
                    Full Name
                  </label>

                  <input
                    id="name"
                    placeholder="Your name"
                    autoComplete="name"
                    className={inputClass}
                    {...register("name", {
                      required: "Name is required",
                      maxLength: {
                        value: 100,
                        message: "Maximum 100 characters",
                      },
                      validate: (value) =>
                        value.trim().length >= 2 || "Enter a valid name",
                    })}
                  />

                  {errors.name && (
                    <p className="text-red-600 text-sm mt-2">
                      {errors.name.message}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block font-medium mb-2">
                    Email Address
                  </label>

                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    className={inputClass}
                    {...register("email", {
                      required: "Email is required",
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: "Enter a valid email address",
                      },
                    })}
                  />

                  {errors.email && (
                    <p className="text-red-600 text-sm mt-2">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <label htmlFor="phone" className="block font-medium mb-2">
                    Phone Number (Optional)
                  </label>

                  <input
                    id="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="0400 000 000"
                    className={inputClass}
                    {...register("phone", {
                      maxLength: {
                        value: 25,
                        message: "Enter a valid phone number",
                      },
                    })}
                  />

                  {errors.phone && (
                    <p className="text-red-600 text-sm mt-2">
                      {errors.phone.message}
                    </p>
                  )}
                </div>

                {/* Subject */}
                <div>
                  <label htmlFor="subject" className="block font-medium mb-2">
                    Subject
                  </label>

                  <select
                    id="subject"
                    className={inputClass}
                    {...register("subject", {
                      required: "Please select a subject",
                    })}
                  >
                    <option value="">Select a subject</option>
                    <option value="general">General Enquiry</option>
                    <option value="feedback">Feedback</option>
                    <option value="catering">Catering</option>
                    <option value="events">Special Events</option>
                    <option value="orders">Order Enquiry</option>
                  </select>

                  {errors.subject && (
                    <p className="text-red-600 text-sm mt-2">
                      {errors.subject.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block font-medium mb-2">
                  Your Message
                </label>

                <textarea
                  id="message"
                  rows={6}
                  placeholder="How can we help you?"
                  className={inputClass}
                  {...register("message", {
                    required: "Message is required",
                    validate: (value) =>
                      value.trim().length >= 10 ||
                      "Please enter at least 10 characters",
                    maxLength: {
                      value: 2000,
                      message: "Maximum 2000 characters",
                    },
                  })}
                />

                {errors.message && (
                  <p className="text-red-600 text-sm mt-2">
                    {errors.message.message}
                  </p>
                )}
              </div>

              {success && (
                <div role="status" className="bg-pistachio rounded-xl p-4">
                  Form validated successfully! This is a demo. Your message has
                  not been sent.
                </div>
              )}

              <Button type="submit" className="rounded-full h-12 px-8">
                <Send className="size-5" />
                Send Message
              </Button>

              <p className="text-xs text-chocolate/60">
                Demo enquiry form — message delivery is not yet connected.
              </p>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}

export default ContactForm;
