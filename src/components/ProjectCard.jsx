import { motion } from "framer-motion";

export default function ProjectCard({project, onClick}){
    if (project.media==='video') {
      return (
        <motion.div 
          whileHover={{ scale: 1.03 }}
          transition= {{ duration: 0.3 }}

          key={project.title} onClick={onClick} className="col-xl-6 col-lg-6 col-md-6 grid-item grid-video other" >
          <div className="work-holder scale-animation"  >
            <div className="video-wrapper four-three">
                <h3 className="title">{project.title}</h3>
                <span>{project.subTitle}</span>
                <video playsInline loop muted preload="metadata" src={'/images/works/'+ project.mediaName}></video>
                <div className="BtnReadMore">
                    <button onClick={onClick}>Read more</button>
                </div>
                
            </div>
          </div>
        </motion.div>
      );
    }
    if (project.media==='image') {
        return (
          <motion.div 
            whileHover={{ scale: 1.03 }}
            transition= {{ duration: 0.3 }}
            key={project.title} onClick={onClick} className="col-xl-6 col-lg-6 col-md-6 grid-item photography" >
            <div className="work-holder scale-animation"   >
            <figure className="portfolio-item">
                <h3 className="title">{project.title}</h3>
                <span>{project.subTitle} </span>
                <img src={'/images/works/' + project.mediaName} alt="" />
                <div className="BtnReadMore">
                    <button onClick={onClick} >Read more</button>
                </div>
            </figure>
            </div>
          </motion.div>
        );  
    }
}