import { motion } from "framer-motion";
function get_data_tools(data){
  const listData = data.map((item)=>{
    return (
        <li key={item.title}>
          <div className="bar-info">
            <h3>{item.title}</h3>
            <span>{item.level}%</span>
          </div>
          <div className="progress">
            <div className="percentage" style={{width: item.level+'%'}}></div>
          </div>
        </li>
    );
  });
  return listData;
}
export default function Tools({integration, hosting, marketing}){
  const integrationData = get_data_tools(integration);
  const hostingData = get_data_tools(hosting);
  const marketingData = get_data_tools(marketing);
  return (
    <motion.div
      initial={{ opacity: 0, y:50 }}
      whileInView={{ opacity: 1, y: 0  }}
      viewport={{ once: true }}
      transition={{ duration:1.5 }} 
      className="row" >

        <div className="col-xl-1 col-lg-1 col-md-1 col-sm-1 col-1 classic-animation">
          <h2 className="skills-category">Integrations</h2>
        </div>
        <div className="col-xl-3 col-lg-3 col-md-3 col-sm-11 col-11 classic-animation">
          <ul className="skill-list">
            {integrationData}
          </ul>
        </div>

        <div className="col-xl-1 col-lg-1 col-md-1 col-sm-1 col-1 classic-animation">
          <h2 className="skills-category">Hosting</h2>
        </div>
        <div className="col-xl-3 col-lg-3 col-md-3 col-sm-11 col-11 classic-animation">
          <ul className="skill-list">
            {hostingData}
          </ul>
        </div>

        <div className="col-xl-1 col-lg-1 col-md-1 col-sm-1 col-1 classic-animation">
          <h2 className="skills-category">Marketing</h2>
        </div>
        <div className="col-xl-3 col-lg-3 col-md-3 col-sm-11 col-11 classic-animation">
          <ul className="skill-list">
            {marketingData}
            
          </ul>
        </div>
      </motion.div>
  );
}