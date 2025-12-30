import React from 'react'
import './Skills.scss'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import SkillCircle from '../SkillCircle/SkillCircle'
import { useTranslation } from 'react-i18next'


const skills = [
  { name: "HTML", level: 80 },
  { name: "CSS / SCSS", level: 75 },
  { name: "JavaScript", level: 65 },
  { name: "React", level: 55 },
  { name: "TypeScript", level: 25 },
  { name: "Git / GitHub", level: 45 },
]



const Skills = () => {

  const { t } = useTranslation()

  return (
    <section className="skills">
      <div className="skills__container">
        <h2 className="skills__title">
          {t('skills')}
          </h2>

        <Swiper
          modules={[Pagination, Navigation]}
          grabCursor
          centeredSlides
          slidesPerView="auto"
          speed={800}
          slideToClickedSlide
          spaceBetween={60}
          pagination={{ clickable: true }}
          navigation
          className="skills__slider"
        >
          {skills.map((skill, i) => (
            <SwiperSlide 
            key={i} 
            className="skills__slide"
            >
              <div className="skills__item">
                <SkillCircle percent={skill.level} />
                <p className="skills__name">{skill.name}</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  )
}

export default Skills
