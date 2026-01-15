import { useEffect, useRef } from 'react';
import ImageSlider from "./SlideImage";
import { motion } from 'framer-motion';

function GetObjectives(dataObjectives){
    if (dataObjectives.lenght > 0) {
        return (
            <div>
                
            <h5><u>Objectives</u></h5>
            <ul>
                {dataObjectives.map((item, i) => (
                <li
                    key={i}
                    dangerouslySetInnerHTML={{ __html: item }}
                />
                
                ))}
            </ul>
            </div>
        )
    }
    
}


function ProjectModal({ project, onClose }) {
    const modalRef = useRef(null);
    
    useEffect(() => {
        window.scrollTo({
        top: 0,
        behavior: 'smooth' 
        });
    }, []);

  if (!project) return null;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="modal-overlay" onClick={onClose}>
      
      <motion.div 
        initial={{scale:2, opacity:0}}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale:2, opacity: 0}}
      className="modal-container" onClick={(e) => e.stopPropagation()} >

        <button className="modal-close" onClick={onClose}>×</button>

        <div className="modal-header">
          <h2>{project.title}</h2>
          <h4>{project.subTitle}</h4>
        </div>

        <section className="modal-media">
          {project.media === "video" ? (
            <video controls playsInline>
              <source src={'/images/works/'+ project.mediaName} type="video/mp4" />
            </video>
          ) : (
            <img src={'/images/works/'+project.mediaName} alt={project.title} />
          )}
        </section>

        <section className="modal-section">
          <p dangerouslySetInnerHTML={{ __html: project.description }} />
          
        </section>

        <ImageSlider images={project.gallery} />

        
        <GetObjectives dataObjectives={project.objectives} />
       


        <section className="modal-grid">
          

          <div>
            <h5><u>Technical Contribution</u></h5>
            <ul>
              {project.contributions.map((item, i) => (
                <li
                    key={i}
                    dangerouslySetInnerHTML={{ __html: item }}
                />
              ))}
            </ul>
          </div>

          <div>
            <h5><u>Technologies Used</u></h5>
            <ul className="tech-list">
              {project.technologies.map((tech, i) => (
                <li
                    key={i}
                    dangerouslySetInnerHTML={{ __html: tech }}
                />
              ))}
            </ul>
          </div>
        </section>

        <section className="modal-section">
          <h5><u> { project.addedValue && 'Added Value' } </u></h5>
          <p dangerouslySetInnerHTML={{ __html: project.addedValue }} />
        </section>

      </motion.div>

    </motion.div>
  );
}

export default ProjectModal;
