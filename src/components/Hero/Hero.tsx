import { BrowserRouter } from "react-router-dom"
import { Container } from "./styles"
import { motion } from "framer-motion"
import Illustration from "../../assets/illustration.svg"
import { NavHashLink } from "react-router-hash-link"
import linkedin from '../../assets/linkedin.svg'
import githubIcon from '../../assets/github.svg'
import Hello from '../../assets/Hello.gif'
const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
}

const fadeInRight = {
  initial: { opacity: 0, x: 60 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.6 }
}

export function Hero() {
  return (
    <Container id="home">
      <div className="hero-text">
        <motion.div
          initial={fadeInUp.initial}
          animate={fadeInUp.animate}
          transition={{ ...fadeInUp.transition, delay: 0 }}
        >
          <p>Hello <img src={Hello} alt="Hello" width="20px"/>, I'm</p>
        </motion.div>
        <motion.div
          initial={fadeInUp.initial}
          animate={fadeInUp.animate}
          transition={{ ...fadeInUp.transition, delay: 0.2 }}
        >
          <h1>Sekar</h1>
        </motion.div>
        <motion.div
          initial={fadeInUp.initial}
          animate={fadeInUp.animate}
          transition={{ ...fadeInUp.transition, delay: 0.4 }}
        >
          <h3>Business Analyst</h3>
        </motion.div>
        <motion.div
          initial={fadeInUp.initial}
          animate={fadeInUp.animate}
          transition={{ ...fadeInUp.transition, delay: 0.6 }}
        >
          <p className="small-resume">1 Year Experience</p>
        </motion.div>
        <motion.div
          initial={fadeInUp.initial}
          animate={fadeInUp.animate}
          transition={{ ...fadeInUp.transition, delay: 0.8 }}
        >
          <BrowserRouter>
            <NavHashLink smooth to="#contact" className="button">Contact</NavHashLink>
          </BrowserRouter>
        </motion.div>
        <motion.div
          initial={fadeInUp.initial}
          animate={fadeInUp.animate}
          transition={{ ...fadeInUp.transition, delay: 1.0 }}
        >
          <div className="social-media">
            <a
              href="https://www.linkedin.com/in/sekar-v"
              target="_blank"
              rel="noreferrer"
            >
              <img src={linkedin} alt="Linkedin" />
            </a>
            <a
              href="https://github.com/SEKAR-VR"
              target="_blank"
              rel="noreferrer"
            >
              <img src={githubIcon} alt="GitHub" />
            </a>
            {/* <a
              href=""
              target="_blank"
              rel="noreferrer"
            >
              <img src={whatsapp} alt="Whatsapp" />
            </a>  
            <a
              href=""
              target="_blank"
              rel="noreferrer"
            >
              <img src={telegram} alt="telegram" />
            </a> */}
          </div>
        </motion.div>
      </div>
      <div className="hero-image">
        <motion.div
          initial={fadeInRight.initial}
          animate={fadeInRight.animate}
          transition={{ ...fadeInRight.transition, delay: 1.0 }}
        >
          <img src={Illustration} alt="Ilustração" />
        </motion.div>
      </div>
    </Container>
  )
}