import Header from '../layouts/header.jsx'
import Loading from '../components/Loading.jsx'
import Footer from '../layouts/footer.jsx'
import { projects, languages, integration, hosting, marketing } from '../data/data.jsx'

import Intro from '../components/Intro.jsx'
import Expertise from '../components/Expertise.jsx'
import Projects from '../components/Projects.jsx'
import Languages from '../components/Languages.jsx'
import Tools from '../components/Tools.jsx'
import Contact from '../components/Contact.jsx'

export default function Home(){
    return (
        <div className="page-cover">
        <div id="page-scroll">
          <div className="barba-wrapper">
            <main>
              <div className="container">
                <div className="page-wrapper">
                  <Header />
                  <Intro />
                  <Expertise />
                  
                  <h5 className="underline-title">PORTFOLIO</h5>
                  <div  className="spacer-15"></div>
                  <p>This is a selection of a few projects from my portfolio, carefully chosen to showcase my web development skills and approach.</p>
                  <Projects data={projects} />

                  <div className="skills">
                    <h5 className="underline-title classic-animation">Technical Skills</h5>
                    <div className="spacer-60"></div>
                    <Languages data={languages} />
                    <div className="spacer-45"></div>
                    <hr />
                    <div className="spacer-45"></div>
                    <Tools integration={integration} hosting={hosting} marketing={marketing} />
                  </div>

                  <Contact />
                </div>
              </div>
              <Footer />
            </main>
          </div>
        </div>
      </div>
    );
}