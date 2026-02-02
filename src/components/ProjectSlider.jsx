import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

function ProjectSlider({ images, title = "Project preview" }) {
  return (
    <Swiper
      spaceBetween={20}
      slidesPerView={1}
      className="rounded-lg shadow"
    >
      {images.map((img, i) => (
        <SwiperSlide key={`${title}-${i}`}>
          <img
            src={img}
            alt={`${title} screenshot ${i + 1}`}
            loading="lazy"
            className="w-full rounded-lg object-cover"
          />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}

export default ProjectSlider;
