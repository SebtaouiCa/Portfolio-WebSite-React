import { FaExternalLinkAlt } from "react-icons/fa";

export default function Footer(){
    return (
        <footer>
          <div className="container">
            <div className="footer-inner">
              <div className="copyright">
                <p>Copyright 2026 - All right reserved</p>
              </div>
              <ul className="social">
                <li><a target="_blank" href="https://sebtaoui.ca"><FaExternalLinkAlt /> www.sebtaoui.ca</a></li>
                
              </ul>
            </div>
          </div>
        </footer>
    );
}