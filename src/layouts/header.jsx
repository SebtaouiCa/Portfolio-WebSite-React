import { FaFileDownload } from "react-icons/fa";
import { motion } from "framer-motion";
export default function Header(){
    return (
        <header id="fixed">
          <motion.div 
            whileHover={{ y: -3}}
            whileTap={{ scale: 1.1 }}
            className="myresume"> 
            <a target="_blank" href="Resume_WebDeveloper_Younes.pdf">
              <FaFileDownload className="icons_download" />  My Resume</a> 
          </motion.div>
        </header>
    );
}