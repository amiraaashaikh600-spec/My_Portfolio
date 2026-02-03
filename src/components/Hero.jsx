import { motion } from 'framer-motion';
import { styles } from '../styles';
import { ComputersCanvas } from './canvas';

const Hero = () => {
  return (
    <section className='relative w-full h-screen mx-auto'>
      <div className={`${styles.paddingX} absolute inset-0 top-[120px] max-w-7xl mx-auto flex flex-row items-start gap-5`}>
        <div className='flex flex-col justify-center items-center mt-5'>
          <div className='w-5 h-5 rounded-full bg-[#915EFF]' />
          <div className='w-1 sm:h-80 h-40 violet-gradient' />
        </div>

        <div className='relative z-10'>
          <h1 className={`${styles.heroHeadText} text-white`}>
            Hi, I'm <span className='text-[#915EFF]'>Amira</span>
          </h1>
          <p className={`${styles.heroSubText} mt-4 text-white-100`}>
            I develop 3D visuals, user interfaces <br className='sm:block hidden' />
            and web applications
          </p>
        </div>
      </div>

      <ComputersCanvas />

      <div className='absolute bottom-10 left-0 right-0 w-full flex justify-center items-center z-20'>
        <a href="#about" className='cursor-pointer'>
          <div className='w-[35px] h-[64px] rounded-3xl border-2 border-white flex justify-center items-start p-1'>
            <motion.div
              animate={{
                y: [0, 20, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                repeatType: "loop",
              }}
              className='w-2 h-2 rounded-full bg-white mt-2'
            />
          </div>
        </a>
      </div>
    </section>
  )
}

export default Hero