import { motion } from "framer-motion"
import { styles } from "../styles"
import { staggerContainer } from "../utils/motion"

const SectionWrapper = (Component, idName) => {
  return function HOC() {
    return (
      <motion.section
        variants={staggerContainer()}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.25 }}

        className={`${styles.padding} max-w-7xl mx-auto relative z-0 py-20`}
      >
        <span className="hash-span" id={idName} style={{ position: 'absolute', top: '-100px' }}>
          &nbsp;
        </span>
        

        <div className="mt-20 mb-20">
          <Component />
        </div>
      </motion.section>
    )
  }
}

export default SectionWrapper