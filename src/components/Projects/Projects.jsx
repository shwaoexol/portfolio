import React from 'react'
import { getRepos } from '../../api/repos'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Scrollbar } from 'swiper/modules'

import 'swiper/css'
import 'swiper/css/scrollbar'
import './Projects.scss'
import { useTranslation } from 'react-i18next'

const Projects = () => {

  const { t } = useTranslation()
  const { data } = getRepos()

  return (
    <section className="my__projects">
      <h2 className="my__projects-title">
        {t('myProjects')}
        </h2>

      <Swiper
        modules={[Scrollbar]}
        spaceBetween={20}
        slidesPerView={1}
        scrollbar={{ draggable: true }}
        breakpoints={{
          768: {
            slidesPerView: 2,
          },
          1024: {
            slidesPerView: 3,
          },
        }}
      >
        {data &&
          data.map((rep) => (
            <SwiperSlide key={rep.id}>
              <div className="project__card">
                <h3 className="repos__name">{rep.name}</h3>
                <p className="repos__text">{rep.description}</p>
                <a className="repos__link" href={rep.html_url} target="_blank" rel="noreferrer">
                  GitHub
                </a>
              </div>
            </SwiperSlide>
          ))}
      </Swiper>
    </section>
  )
}

export default Projects
