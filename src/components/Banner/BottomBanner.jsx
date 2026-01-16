import React from 'react'
import { motion } from "motion/react"
import astronautIcon from '../../assets/img/astronaut-white.svg';
import whaleIcon from '../../assets/img/whale.svg';
import './Banner.scss'

const BottomBanner = () => {
  return (
    <>
        <section className="bottombanner">
      
      <motion.div
        className="bottombanner__content"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2 }}
      >
      </motion.div>
      <div className="banner__ast-wrap">
        <motion.img
          src={astronautIcon}
          alt="Astronaut"
          className="bottombanner__ast-img"
          initial={{ y: 0 }}
          animate={{ y: [-8, 8, -8] }}
          transition={{
            duration: 8,
            repeat: Infinity
          }}
        />
      </div>
        
     <div className="banner__wh-wrap">
        <motion.img
        src={whaleIcon}
        alt="Whale"
        className="bottombanner__wh-img"
        initial={{ y: 0 }}
        animate={{ y: [10, -10, 10] }}
        transition={{
          duration: 14,
          repeat: Infinity
        }}
      />
     </div>
      
    </section>
    </>
  )
}

export default BottomBanner