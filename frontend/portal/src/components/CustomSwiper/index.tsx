import React from 'react'
import { Autoplay, Pagination } from 'swiper/modules'
import { Swiper, SwiperProps } from 'swiper/react'
// Import Swiper styles
import 'swiper/css'
import 'swiper/css/pagination'

interface CustomSwiperProps extends SwiperProps {
  children: React.ReactNode
}

/**
 * Swiper 슬라이드 (Pagination, Autoplay 모듈 사용)
 * Swiper 6 의 SwiperCore.use() 전역 등록 대신 modules 속성으로 모듈을 지정한다.
 */
const CustomSwiper = (props: CustomSwiperProps) => {
  const { children, ...rest } = props
  return (
    <Swiper modules={[Pagination, Autoplay]} {...rest}>
      {children}
    </Swiper>
  )
}

export default CustomSwiper
