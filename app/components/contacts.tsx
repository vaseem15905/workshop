// "use client";

// import { useState } from "react";

// export default function Contact() {
//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     message: "",
//   });

//   const handleChange = (
//     e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
//   ) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     // For now, just log the data
//     console.log(form);

//     alert("Message submitted successfully!");
//     setForm({ name: "", email: "", message: "" });
//   };

//   return (
//     <section className="py-20 px-6 bg-black text-white">
//       <div className="max-w-3xl mx-auto">
//         <h2 className="text-3xl font-semibold mb-6 text-center">Contact</h2>
//         <p className="text-gray-400 mb-10 text-center">
//           Interested in working together or have a question?  
//           Feel free to reach out.
//         </p>

//         <form
//           onSubmit={handleSubmit}
//           className="space-y-6 bg-gray-900 p-8 rounded-2xl border border-gray-800"
//         >
//           {/* Name */}
//           <div>
//             <label className="block text-sm mb-2">Name</label>
//             <input
//               type="text"
//               name="name"
//               value={form.name}
//               onChange={handleChange}
//               required
//               placeholder="Your name"
//               className="w-full px-4 py-3 bg-black border border-gray-700 rounded-lg outline-none focus:border-green-500"
//             />
//           </div>

//           {/* Email */}
//           <div>
//             <label className="block text-sm mb-2">Email</label>
//             <input
//               type="email"
//               name="email"
//               value={form.email}
//               onChange={handleChange}
//               required
//               placeholder="you@example.com"
//               className="w-full px-4 py-3 bg-black border border-gray-700 rounded-lg outline-none focus:border-green-500"
//             />
//           </div>

//           {/* Message */}
//           <div>
//             <label className="block text-sm mb-2">Message</label>
//             <textarea
//               name="message"
//               value={form.message}
//               onChange={handleChange}
//               required
//               rows={5}
//               placeholder="Your message..."
//               className="w-full px-4 py-3 bg-black border border-gray-700 rounded-lg outline-none focus:border-green-500 resize-none"
//             />
//           </div>

//           {/* Submit */}
//           <button
//             type="submit"
//             className="w-full bg-green-500 text-black py-3 rounded-lg font-medium hover:bg-green-400 transition"
//           >
//             Send Message
//           </button>
//         </form>

//         {/* Static Contact Info */}
//         <div className="mt-10 text-center text-gray-400 text-sm">
//           <p>
//             Email:{" "}
//             <span className="text-green-400">prasath232305@gmail.com</span>
//           </p>
//           <p>Location: Melmaruvathur, India</p>
//         </div>
//       </div>
//     </section>
//   );
// }










"use client";

import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (data.success) {
        alert("Message sent successfully!");
        setForm({ name: "", email: "", message: "" });
      } else {
        alert("Failed to send message");
      }
    } catch {
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-20 px-6 bg-black text-white">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl font-semibold mb-6 text-center">Contact</h2>

        <form
          onSubmit={handleSubmit}
          className="space-y-6 bg-gray-900 p-8 rounded-2xl border border-gray-800"
        >
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Your Name"
            required
            className="w-full px-4 py-3 bg-black border border-gray-700 rounded-lg outline-none"
          />

          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Your Email"
            required
            className="w-full px-4 py-3 bg-black border border-gray-700 rounded-lg outline-none"
          />

          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            placeholder="Your Message"
            rows={5}
            required
            className="w-full px-4 py-3 bg-black border border-gray-700 rounded-lg outline-none resize-none"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-500 text-black py-3 rounded-lg font-medium disabled:opacity-60"
          >
            {loading ? "Sending..." : "Send Message"}
          </button>
        </form>
      </div>
    </section>
  );
}
