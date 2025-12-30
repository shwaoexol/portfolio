import React from "react";
import "./Contact.scss";
import { motion } from "motion/react";
import { useTranslation } from "react-i18next";

const Contact = () => {

  const { t } = useTranslation()
  return (
    <motion.div
      className="contact"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <motion.h2
        className="contact__title"
        whileHover={{ scale: 1.05 }}
        transition={{ type: "spring", stiffness: 200 }}
      >
        {t('contact')}
      </motion.h2>

      <motion.p
        className="contact__text"
        whileHover={{ scale: 1.05 }}
        transition={{ type: "spring", stiffness: 200 }}
      >
        {t('hope')}
      </motion.p>

      <motion.div
        className="contact__email"
        whileHover={{ scale: 1.05 }}
        transition={{ type: "spring", stiffness: 200 }}
      >
        sherova1994@gmail.com
      </motion.div>

      <motion.p
        className="contact__number"
        whileHover={{ scale: 1.05 }}
        transition={{ type: "spring", stiffness: 200 }}
      >
        +998 90 907 13 68
      </motion.p>

      
       <motion.p 
        className="contact__resume"
        whileHover={{ scale: 1.05 }}
        transition={{ type: "spring", stiffness: 200 }}
        >
          {t('review')}{' '}
          <a
            href="https://tashkent.hh.uz/resume/da2640d3ff0f868df10039ed1f546a566c3577"
            target="_blank"
            rel="noopener noreferrer"
          >
            {t('resume')}
          </a>
        </motion.p>  
        
        
      <motion.p 
        className="contact__bottom-text"
        whileHover={{ scale: 1.1 }}
        transition={{ type: "spring", stiffness: 300 }}
      >
        {t('idea')}{' '}
        <a
          href="https://www.youtube.com/watch?v=nqaSboKBIuA"
          target="_blank"
          rel="noopener noreferrer"
        >
          {t('here')} 😄
        </a>
      </motion.p>
    </motion.div>
  );
};

export default Contact;
