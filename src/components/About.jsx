import React from 'react'
import { Tilt } from 'react-tilt'
import { motion } from 'framer-motion'
import { styles } from '../styles'
import { services } from '../constants'
import { fadeIn, textVariant } from '../Utils/motion'
import { SectionWrapper } from '../hoc'

const tiltOptions = {
  max: 45,
  scale: 1,
  speed: 450,
  transition: true,
  easing: "cubic-bezier(.03,.98,.52,.99)",
}

const ServiceCard = ({ index, title, icon }) => (
  <Tilt options={tiltOptions} className="xs:w-[250px] w-full">
    <motion.div
      variants={fadeIn("right", "spring", 0.5 * index, 0.75)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      className="w-full green-pink-gradient p-[1px] rounded-[20px] shadow-card"
    >
      <div className="bg-tertiary rounded-[20px] py-8 px-10 min-h-[280px] flex flex-col justify-center items-center">
        <img src={icon} alt={title} className="w-20 h-20 object-contain mb-4" />
        <h3 className="text-white text-[22px] font-bold text-center">
          {title}
        </h3>
      </div>
    </motion.div>
  </Tilt>
)

const About = () => {
  return (
    <center>
    <div className="w-full">


      <div className="mb-14">
        <motion.div
          variants={textVariant()}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <p className={`${styles.sectionSubText} mb-2 leading-7 cl`}>
            Introduction
          </p>
          <h2 className={styles.sectionHeadText}>
            Overview
          </h2>
        </motion.div>
      </div>


      <div className="mb-24">
        <motion.p
          variants={fadeIn("", "", 0.1, 1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-gray-300 text-[18px] max-w-3xl leading-10  mm"
        >
         <br/> I'm a skilled web developer with experience in JavaScript and
          expertise in frameworks like React, Node.js, and Three.js. I'm a quick
          learner and collaborate closely with clients to create efficient,
          scalable, and user-friendly solutions that solve real-world problems.
          Let's work together to bring your ideas to life!
          <br/>
        </motion.p>
      </div>

      <div className="flex flex-wrap justify-center gap-12 space-y-3 mb-4 np">
        {services.map((service, index) => (
          <ServiceCard key={service.title} index={index} {...service} />
        ))}
      </div>

    </div>
    </center>
  )
}

const WrappedAbout = SectionWrapper(About, "about")
export default WrappedAbout

