import { Container } from "./styles";
import { motion } from "framer-motion";

const fadeInLeft = {
  initial: { opacity: 0, x: -60 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.6 }
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6 }
  }
};

export function Experience() {
  return (
    <Container id="experience">
      <motion.div
        initial={fadeInLeft.initial}
        whileInView={fadeInLeft.animate}
        transition={{ ...fadeInLeft.transition, delay: 0 }}
        viewport={{ once: true }}
      >
        <h2>Experience</h2>
      </motion.div>

      <motion.div 
        className="experience-list"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <motion.div className="experience-item" variants={itemVariants}>
          <div className="experience-header">
            <h3>Business Analyst Intern</h3>
            <span className="company">Tendertrace</span>
          </div>
          <div className="duration">May 2025 – Present</div>
          <div className="tools">
            <strong>Tools:</strong> Confluence, Slack, Jira
          </div>
          <div className="contributions">
            <h4>Key Contributions:</h4>
            <ul>
              <li>Analysed and benchmarked procurement features between Tendertrace's Australia and UK platforms</li>
              <li>Identified and compared government press release sources for public procurement in both regions</li>
              <li>Participated in UI/UX testing and submitted structured feedback for platform improvements</li>
              <li>Contributed to user documentation and internal feature guides for upcoming product releases</li>
              <li>Supported cross-functional team discussions on feature prioritisation and usability testing</li>
            </ul>
          </div>
        </motion.div>

        <motion.div className="experience-item" variants={itemVariants}>
          <div className="experience-header">
            <h3>Business Analyst Intern</h3>
            <span className="company">WebAlive</span>
          </div>
          <div className="duration">Nov 2024 – Feb 2025</div>
          <div className="tools">
            <strong>Tools:</strong> Confluence, Teams
          </div>
          <div className="contributions">
            <h4>Key Contributions:</h4>
            <ul>
              <li>Conducted competitor research and benchmarking for e-commerce websites across various industries</li>
              <li>Analysed payment workflows, inventory management, and checkout flows to identify process gaps</li>
              <li>Prepared Business Requirements Documents (BRDs) and test cases to ensure clarity between client needs and development</li>
              <li>Performed UI testing to verify layout consistency, form validations, and user interactions</li>
              <li>Collaborated with developers to communicate test outcomes and improvement suggestions</li>
              <li>Enhanced documentation and supported internal knowledge base with structured analysis</li>
            </ul>
          </div>
        </motion.div>

        <motion.div className="experience-item" variants={itemVariants}>
          <div className="experience-header">
            <h3>Manual QA Intern</h3>
            <span className="company">Focus Bear</span>
          </div>
          <div className="duration">Mar 2025 – Present</div>
          <div className="tools">
            <strong>Tools:</strong> GitHub Projects, Google Sheets
          </div>
          <div className="contributions">
            <h4>Key Contributions:</h4>
            <ul>
              <li>Performed cross-platform manual testing for desktop and mobile features (iOS & Android) including dark mode, onboarding, and habit tracking</li>
              <li>Logged, tracked, and retested bugs using GitHub Projects; collaborated directly with developers to resolve issues</li>
              <li>Used browser console logs and developer tools to assist with error identification and debugging</li>
              <li>Conducted regression and exploratory testing during sprint cycles</li>
              <li>Participated in Agile stand-ups and a focus group to improve onboarding experience and usability</li>
              <li>Contributed to QA documentation and process improvements</li>
            </ul>
          </div>
        </motion.div>
      </motion.div>
    </Container>
  )
}
