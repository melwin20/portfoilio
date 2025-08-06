import { Container } from "./styles";
import melwin from "../../assets/melwin.jpg";
import python from "../../assets/python.svg"
import java from "../../assets/java.svg"
import wordpress from "../../assets/wordpress.svg";
import shopify from "../../assets/shopify.svg";
import htmlIcon from "../../assets/html-icon.svg";
import cssIcon from "../../assets/css-icon.svg";
import jsIcon from "../../assets/js-icon.svg";
// import nodeIcon from "../../assets/node-icon.svg";
import reactIcon from "../../assets/react-icon.svg";
import typescriptIcon from "../../assets/typescript-icon.svg";
import vueIcon from "../../assets/vue-icon.svg";
import boostrapIcon from "../../assets/bootstrap-icon.svg";
import { motion } from "framer-motion";

const fadeInLeft = {
  initial: { opacity: 0, x: -60 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.6 }
};

const fadeInRight = {
  initial: { opacity: 0, x: 60 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.6 }
};



const skillsContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const skillItem = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 }
  }
};

export function About() {
  return (
    <Container id="about">
      <div className="about-text">
        <motion.div
          initial={fadeInLeft.initial}
          whileInView={fadeInLeft.animate}
          transition={{ ...fadeInLeft.transition, delay: 0 }}
          viewport={{ once: true }}
        >
          <h2>About me</h2>
        </motion.div>
        <motion.div
          initial={fadeInLeft.initial}
          whileInView={fadeInLeft.animate}
          transition={{ ...fadeInLeft.transition, delay: 0.1 }}
          viewport={{ once: true }}
        >
          <p>
            I’m a graduate Business Analyst with hands-on experience in CRM evaluation, process mapping, stakeholder engagement, and QA testing. I’ve contributed to projects across e-commerce, SaaS, and consulting, translating business needs into actionable requirements.           </p>
        </motion.div>
        <motion.div
          initial={fadeInLeft.initial}
          whileInView={fadeInLeft.animate}
          transition={{ ...fadeInLeft.transition, delay: 0.2 }}
          viewport={{ once: true }}
          style={{ marginTop: "2rem", marginBottom: "2rem" }}
        >
          <p>
            At Tendertrace, I also conducted analysis to identify and compare government press release sources for procurement data in the UK and Australian platforms. 
          </p>
        </motion.div>
        <motion.div
          initial={fadeInLeft.initial}
          whileInView={fadeInLeft.animate}
          transition={{ ...fadeInLeft.transition, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <p>
            I enjoy aligning technical tools with business goals and have worked with Bizagi, Excel, and Confluence to support analysis, documentation, and solution design 

          </p>
        </motion.div>
        <motion.div
          initial={fadeInLeft.initial}
          whileInView={fadeInLeft.animate}
          transition={{ ...fadeInLeft.transition, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <div className="education">
            <h3>Education:</h3>
            <h4> Masters of Business Information Systems</h4>
            <p>Swinburne University of Technology | July 2023 - July 2025</p>
          </div>
        </motion.div>
        <motion.div
          initial={fadeInLeft.initial}
          whileInView={fadeInLeft.animate}
          transition={{ ...fadeInLeft.transition, delay: 0.55 }}
          viewport={{ once: true }}
        >
          {/* <div className="experience">
             <h3>Experience:</h3><h4>Software Developer</h4>
            <p>KIWIS AND BROWNIES IT SOLUTIONS | October 2024 - Present</p>
            <p>Bangalore, India</p>
          </div> */}
        </motion.div>

        <motion.div
          initial={fadeInLeft.initial}
          whileInView={fadeInLeft.animate}
          transition={{ ...fadeInLeft.transition, delay: 0.6 }}
          viewport={{ once: true }}
        >
          <h3>Here are my main skills:</h3>
        </motion.div>
        <motion.div
          className="hard-skills"
          variants={skillsContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.div className="hability" variants={skillItem}>
            <img src={python} alt="python" />
          </motion.div>
          <motion.div className="hability" variants={skillItem}>
            <img src={java} alt="java" />
          </motion.div>
          <motion.div className="hability" variants={skillItem}>
            <img src={jsIcon} alt="JavaScript" />
          </motion.div>
          <motion.div className="hability" variants={skillItem}>
            <img src={reactIcon} alt="React" />
          </motion.div>
          <motion.div className="hability" variants={skillItem}>
            <img src={typescriptIcon} alt="Typescript" />
          </motion.div>
          <motion.div className="hability" variants={skillItem}>
            <img src={vueIcon} alt="Vue" />
          </motion.div>
          <motion.div className="hability" variants={skillItem}>
            <img src={wordpress} alt="Wordpress" />
          </motion.div>
          <motion.div className="hability" variants={skillItem}>
            <img src={shopify} alt="shopify" />
          </motion.div>
          <motion.div className="hability" variants={skillItem}>
            <img src={htmlIcon} alt="Html" />
          </motion.div>
          <motion.div className="hability" variants={skillItem}>
            <img src={cssIcon} alt="Css" />
          </motion.div>
          <motion.div className="hability" variants={skillItem}>
            <img src={boostrapIcon} alt="bootstrap" />
          </motion.div>
        </motion.div>
      </div>
      <div className="about-image">
        <motion.div
          initial={fadeInRight.initial}
          whileInView={fadeInRight.animate}
          transition={{ ...fadeInRight.transition, delay: 0.21 }}
          viewport={{ once: true }}
        >
          <img src={melwin} alt="Melwin" />
        </motion.div>
      </div>
    </Container>
  )
}
