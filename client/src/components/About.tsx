<<<<<<< HEAD
"use client";

import { urlFor } from "@/sanity/client";
import { motion } from "framer-motion";
import Image from "next/image"

export default function About({ profile }: { profile: any }) {
  console.log("profile:", profile)

  return (
    <section id="about" className="container mx-auto px-6 py-24">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative group"
        >
          <div className="absolute -inset-4 bg-gradient-to-tr from-brand-primary to-brand-secondary rounded-2xl blur-2xl opacity-20 group-hover:opacity-40 transition-opacity" />
          <div className="relative aspect-square rounded-2xl bg-white/5 border border-white/10 overflow-hidden flex items-center justify-center">
           
              <Image
                src="/images/cartoon.png"
                alt={profile.name || "Profile Image"}
                fill // Use fill for 'aspect-square' containers in Next.js
                className="object-cover"
              />
         
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-sm uppercase tracking-widest text-brand-primary font-bold mb-4">About Me</h2>
          <h3 className="text-4xl md:text-5xl font-black tracking-tight mb-6">Building the future, one line of code at a time.</h3>
          <p className="text-lg text-foreground/60 leading-relaxed mb-8">
            {profile?.shortBio || "I build modern web applications and AI-powered solutions. Passionate about LangChain, Next.js, and building scalable systems."}
          </p>
          <div className="grid grid-cols-2 gap-6">
            <div>
              <h4 className="font-bold text-brand-primary mb-1">Email</h4>
              <p className="text-foreground/80">harshit283773@gmail.com</p>
            </div>
            <div>
              <h4 className="font-bold text-brand-primary mb-1">Location</h4>
              <p className="text-foreground/80">Remote / Worldwide</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
=======
// "use client";

// import { urlFor } from "@/sanity/client";
// import { motion } from "framer-motion";
// import Image from "next/image"

// export default function About({ profile }: { profile: any }) {
//   console.log("profile:", profile)

//   return (
//     <section id="about" className="container mx-auto px-6 py-24">
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
//         <motion.div
//           initial={{ opacity: 0, x: -30 }}
//           whileInView={{ opacity: 1, x: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.8 }}
//           className="relative group"
//         >
//           {/* <div className="absolute -inset-4 bg-gradient-to-tr from-brand-primary to-brand-secondary rounded-2xl blur-2xl opacity-20 group-hover:opacity-40 transition-opacity" /> */}
//           <div className="relative aspect-square rounded-2xl bg-white/5 border border-white/10 overflow-hidden flex items-center justify-center">
           
//               <Image
//                 src="/images/cartoon.png"
//                 alt={profile.name || "Profile Image"}
//                 fill // Use fill for 'aspect-square' containers in Next.js
//                 className="object-cover"
//               />
         
//           </div>
//         </motion.div>

//         <motion.div
//           initial={{ opacity: 0, x: 30 }}
//           whileInView={{ opacity: 1, x: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.8 }}
//         >
//           <h2 className="text-sm uppercase tracking-widest text-brand-primary font-bold mb-4">About Me</h2>
//           <h3 className="text-4xl md:text-5xl font-black tracking-tight mb-6">Building the future, one line of code at a time.</h3>
//           <p className="text-lg text-foreground/60 leading-relaxed mb-8">
//             {profile?.shortBio || "I build modern web applications and AI-powered solutions. Passionate about LangChain, Next.js, and building scalable systems."}
//           </p>
//           <div className="grid grid-cols-2 gap-6">
//             <div>
//               <h4 className="font-bold text-brand-primary mb-1">Email</h4>
//               <p className="text-foreground/80">{profile.email || "harshit283773@gmail.com"}</p>
//             </div>
//             <div>
//               <h4 className="font-bold text-brand-primary mb-1">Location</h4>
//               <p className="text-foreground/80">Remote / Worldwide</p>
//             </div>
//           </div>
//         </motion.div>
//       </div>
//     </section>
//   );
// }
>>>>>>> feature/skills-ui
