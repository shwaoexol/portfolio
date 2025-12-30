import React from 'react';
import './Banner.scss';
import { motion } from "motion/react"
import astronautIcon from '../../assets/img/astronaut-white.svg';
import whaleIcon from '../../assets/img/whale.svg';
import { useTranslation } from 'react-i18next';

const Banner = () => {

  const { t } = useTranslation()

  return (
    <section className="banner">
      
      <motion.div
        className="banner__content"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2 }}
      >
        <h1 className="banner__title">
          {t('hi')}
          </h1>
        <p className="banner__text">
          {t('developer')}
          </p>
      </motion.div>

      <motion.img
        src={astronautIcon}
        alt="Astronaut"
        className="banner__ast-img"
        initial={{ y: 0 }}
        animate={{ y: [-8, 8, -8] }}
        transition={{
          duration: 8,
          repeat: Infinity
        }}
      />

      <motion.img
        src={whaleIcon}
        alt="Whale"
        className="banner__wh-img"
        initial={{ y: 0 }}
        animate={{ y: [10, -10, 10] }}
        transition={{
          duration: 14,
          repeat: Infinity
        }}
      />
    </section>
  );
};

export default Banner;
