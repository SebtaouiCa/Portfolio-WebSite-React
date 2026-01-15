import { FaCode } from "react-icons/fa";
import { RiSecurePaymentLine } from "react-icons/ri";
import { TbApi } from "react-icons/tb";
import { SiHostinger } from "react-icons/si";
import { LiaExpeditedssl } from "react-icons/lia";
import { GrOptimize } from "react-icons/gr";
import { motion } from "framer-motion";

export default function Expertise(){
  return(
    <motion.div 
      initial={{ opacity: 0, y:50 }}
      whileInView={{ opacity: 1, y: 0  }}
      viewport={{ once: true }}
      transition={{ duration:1.5 }}>
    <section className="services scale-animation" >
        <div className="spacer-45"></div>
          <div className="spacer-45"></div>
          <h5 className="underline-title">Area of expertise</h5>

        <div className="row services">
          <div className="spacer-60"></div>
          <div className="col-xl-4 col-lg-4 col-md-6 col-sm-6">
            <div className="service-item">
            <FaCode className='icons' />
            <h5> Full-Stack <br />Developer </h5>
          </div>
          </div>
        
          <div className="col-xl-4 col-lg-4 col-md-6 col-sm-6">
            <div className="service-item">
            <RiSecurePaymentLine className='icons' />
            <h5> Online <br />Payment Integration </h5>
          </div>
          </div>
   
          <div className="col-xl-4 col-lg-4 col-md-6 col-sm-6">
            <div className="service-item">
            <TbApi className='icons' />
            <h5> API <br />& System Integration </h5>
          </div>
          </div>
       
          
        </div>
      </section>

    <section className="services scale-animation" >
        
          <h5 className="underline-title">Additional Skills</h5>

        <div className="row services">
          <div className="spacer-60"></div>
          <div className="col-xl-4 col-lg-4 col-md-6 col-sm-6">
            <div className="service-item">
            <SiHostinger className='icons' />
            <h5> Web Hosting <br />Management </h5>
          </div>
          </div>
          
          <div className="col-xl-4 col-lg-4 col-md-6 col-sm-6">
            <div className="service-item">
            <LiaExpeditedssl className='icons' />
            <h5> SSL <br />& Encryption </h5>
          </div>
          </div>
          
          <div className="col-xl-4 col-lg-4 col-md-6 col-sm-6">
            <div className="service-item">
            <GrOptimize className='icons' />
            <h5> Seo <br /> Optimization </h5>
          </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}


