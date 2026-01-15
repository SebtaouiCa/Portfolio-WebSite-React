import { useState } from "react";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModel";
import { motion } from "framer-motion";


export default function Projects({data}){
  const [selectProject, setSelectProject] = useState(null);
  const listProjects = data.map((project)=>{
    return <ProjectCard 
              key={project.title}
              project={project} 
              onClick={()=>setSelectProject(project)} />
  });
  return (
    <motion.section

      initial={{ opacity: 0, y:50 }}
      whileInView={{ opacity: 1, y: 0  }}
      viewport={{ once: true }}
      transition={{ duration:1.5 }}

      className="portfolio" id="portfolio"> 
        <div className="row masonry">
          {listProjects}

          {selectProject && (
            <ProjectModal project={selectProject} onClose={()=>setSelectProject(null)} />
          )}

        </div>
      </motion.section>
  );
}