import {
  Award,
  Headphones,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  UsersRound,
} from "lucide-react";
import PageTopSection from '@/components/common/PageTopSection'
import AboutSection from '../home/section/AboutSection'
import CtaSection from '../home/section/CtaSection'
import Reveal from '@/components/common/Reveal'

export default function AboutPage() {
  return (
    <main>
     <PageTopSection title='About Us'/>
     <AboutSection/>

     <section className="bg-white px-4 py-14 transition-colors dark:bg-gray-950 md:py-20">
       <div className="mx-auto grid max-w-[1330px] items-center gap-10 lg:grid-cols-2 lg:gap-16">
         <Reveal className="relative" direction="right">
           <div className="absolute -left-3 -top-3 h-24 w-24 rounded-3xl bg-orange-500/15" />
           <img
             src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=85"
             alt="DJ DMAX live event experience"
             className="relative h-[320px] w-full rounded-3xl object-cover shadow-xl shadow-orange-950/10 sm:h-[420px]"
           />
           <div className="absolute bottom-5 right-5 rounded-2xl bg-orange-500 px-5 py-4 text-white shadow-lg">
             <p className="text-3xl font-black">100%</p>
             <p className="mt-1 text-xs font-bold uppercase tracking-wider">Event ready</p>
           </div>
         </Reveal>

         <Reveal delay={0.12} direction="left">
           <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-500">
             Our Journey
           </p>
           <h2 className="testimonial-display mt-3 text-[clamp(2rem,4vw,4.5rem)] leading-[0.95] text-gray-900 dark:text-white">
             Every Beat Has <span className="text-orange-500">A Story</span>
           </h2>
           <p className="mt-6 text-base leading-8 text-gray-600 dark:text-gray-300">
             DJ DMAX started with a simple goal: har celebration ko ordinary se extraordinary banana.
             Aaj hum weddings, corporate events, college shows aur private parties ke liye complete
             music and entertainment experiences craft karte hain.
           </p>
           <p className="mt-4 text-base leading-8 text-gray-600 dark:text-gray-300">
             Hum sirf songs play nahi karte — crowd ka mood read karte hain, right moment choose karte
             hain aur har audience ke saath ek unique energy connection banate hain.
           </p>

           <div className="mt-8 grid grid-cols-3 gap-3">
             {[
               ["500+", "Events"],
               ["6+", "Music styles"],
               ["24/7", "Support"],
             ].map(([value, label]) => (
               <div
                 key={label}
                 className="rounded-2xl border border-gray-200 bg-gray-50 px-3 py-5 text-center dark:border-gray-800 dark:bg-gray-900"
               >
                 <p className="text-xl font-black text-orange-500 sm:text-2xl">{value}</p>
                 <p className="mt-1 text-xs font-semibold text-gray-500 dark:text-gray-400 sm:text-sm">{label}</p>
               </div>
             ))}
           </div>
         </Reveal>
       </div>
     </section>

     <section className="bg-gray-50 px-4 py-14 transition-colors dark:bg-gray-900/50 md:py-20">
       <div className="mx-auto max-w-[1330px]">
         <Reveal className="mx-auto max-w-3xl text-center">
           <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-500">
             Why choose us
           </p>
           <h2 className="testimonial-display mt-3 text-[clamp(2rem,4vw,4.5rem)] leading-[0.95] text-gray-900 dark:text-white">
             Experience That <span className="text-orange-500">Moves You</span>
           </h2>
           <p className="mt-5 text-base leading-7 text-gray-600 dark:text-gray-300">
             Professional planning, powerful sound aur perfectly timed music — sab kuch ek seamless show ke liye.
           </p>
         </Reveal>

         <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
           {[
             {
               icon: Headphones,
               title: "Professional Sets",
               text: "Crowd energy aur event vibe ke according perfectly curated music.",
             },
             {
               icon: ShieldCheck,
               title: "Reliable Production",
               text: "Quality equipment aur disciplined team ke saath smooth execution.",
             },
             {
               icon: Sparkles,
               title: "Custom Experience",
               text: "Har event ke mood, audience aur occasion ke liye tailored show.",
             },
             {
               icon: UsersRound,
               title: "Crowd Connection",
               text: "Dance floor ko engage karne wale live mixes aur instant reactions.",
             },
             {
               icon: HeartHandshake,
               title: "Personal Attention",
               text: "Planning se performance tak har requirement par hands-on support.",
             },
             {
               icon: Award,
               title: "Memorable Moments",
               text: "Aise highlights jo guests ke saath long after the party remain.",
             },
           ].map(({ icon: Icon, title, text }, index) => (
             <Reveal key={title} delay={index * 0.08}>
             <article
               className="group rounded-3xl border border-gray-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-orange-300 hover:shadow-xl hover:shadow-orange-500/10 dark:border-gray-800 dark:bg-gray-950 sm:p-8"
             >
               <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-500 text-white shadow-lg shadow-orange-500/20">
                 <Icon size={23} />
               </div>
               <h3 className="mt-5 text-xl font-bold text-gray-900 dark:text-white">{title}</h3>
               <p className="mt-3 leading-7 text-gray-600 dark:text-gray-400">{text}</p>
             </article>
             </Reveal>
           ))}
         </div>
       </div>
     </section>
     <CtaSection/>

    </main>
  )
}
