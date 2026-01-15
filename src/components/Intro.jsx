import { FaWhatsapp } from "react-icons/fa";
import { MdAlternateEmail } from "react-icons/md";
import { CiLocationOn } from "react-icons/ci";
import { FaGithub } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { motion } from "framer-motion"
import { Typewriter } from "react-simple-typewriter"
export default function Intro(){
  return (
    <motion.section 
      initial={{ opacity: 0,y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.1 }}
      className="hero">
        <div className="row">
          <div className="col-xl-3 col-lg-4 col-md-6 profile-pic">
            <div className="image clip-animation from-left">
              <img src="/images/profile.webp" alt="" className="imgProfile" />
            </div>
            
          </div>
          <div className="col-xl-9 col-lg-8 col-md-6 right-content">
            <h5 className="hi classic-animation">Hello <span>👋</span></h5>
            <div className="spacer-15"></div>
            <motion.h1 
              initial={{ opacity: 0, y:30 }}
              animate={{ opacity:1, y: 0}}
              transition={{ duration: 0.8, ease: "easeOut"}}
              className="hero-big classic-animation" >I'm Younes Sebtaoui<br /> 
              <span className="ZnBloc">I am  a </span>
              <span className="element" data-values=" Web Developer.,  Full-Stack Developer.," data-loop="true" data-backdelay="2">
              <Typewriter 
                words={["Web Developer PHP/ReactJs", "Full-Stack Web Developer", "PHP & Laravel Specialist", "React Frontend Developer" ]} 
                loop={0} 
                cursor
                cursorStyle="|" 
                typeSpeed={60} 
                deleteSpeed={40}
                delaySpeed={1500} />
              </span>
              </motion.h1>
            <div className="spacer-30"></div>
            <hr className="clip-animation"  />
            <ul className="row profile-info clip-animation" >
              <li className="col-xl-3 col-lg-6"> <a target="_blank" href="https://wa.me/6476674180">
                <FaWhatsapp className='icon-contact' /> <span>+1 647 667 4180</span></a></li>
              <li className="col-xl-4 col-lg-6"> <a target="_blank" href="mailto:sebtaoui.ca@gmail.com">
                <MdAlternateEmail className='icon-contact' /> <span>sebtaoui.ca@gmail.com</span></a></li>
              <li className="col-xl-5 col-lg-6"> 
                <CiLocationOn className='icon-contact'/> <span>Downtown Toronto, Canada </span></li>
              <li className="col-xl-2 col-lg-6">
                <a target="_blank" href="https://www.linkedin.com/in/younes-sebtaoui-it-digital-tech/">
                <FaLinkedin className='icon-contact' /><span> LinkedIn</span></a></li>
              <li className="col-xl-2 col-lg-6"> 
                <a target="_blank" href="https://github.com/SebtaouiCa/">
                <FaGithub className='icon-contact' /> <span> GitHub</span></a></li>

            </ul>
          </div>
        </div>
        <div className="spacer-30"></div>
        <h5 className="underline-title">Who I am ?</h5>
        <div className="spacer-15"></div>
        <p className="clip-animation" >
          Senior Full-Stack Web Developer <u>based in Canada</u>, with strong expertise in <u>React</u>, <u>PHP</u>, and <u>Laravel</u>. Proven experience in building scalable architectures, <u>secure payment workflows</u>, and performance-optimized applications. I focus on writing clean code and delivering <u>reliable solutions</u> aligned with business objectives.
          </p>

      </motion.section>
  );
}