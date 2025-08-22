// import { useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import Container from "../../ui/Container";
import Section from "../../ui/Section";

const clients = [
  "/img/clients/client-1.png",
  "/img/clients/client-2.png",
  "/img/clients/client-3.png",
  "/img/clients/client-4.png",
  "/img/clients/client-5.png",
  "/img/clients/client-6.png",
  "/img/clients/client-7.png",
  "/img/clients/client-8.png",
];

function ClientSection() {
  return (
    <Section id="clients" className="clients">
      <Container className="section-title" dataAos="fade-up">
        <h2>Clients</h2>
        <p>We work with the best clients</p>
      </Container>
      <Container dataAos="fade-up" dataAosDelay="100">
        <Swiper
          modules={[Autoplay, Pagination]}
          loop={true}
          speed={600}
          autoplay={{ delay: 5000 }}
          slidesPerView="auto"
          pagination={{ clickable: true }}
          breakpoints={{
            320: { slidesPerView: 2, spaceBetween: 40 },
            480: { slidesPerView: 3, spaceBetween: 60 },
            640: { slidesPerView: 4, spaceBetween: 80 },
            992: { slidesPerView: 6, spaceBetween: 120 },
          }}
          className="mySwiper"
        >
          {clients.map((client, index) => (
            <SwiperSlide key={index}>
              <img
                src={client}
                className="img-fluid"
                alt={`Client ${index + 1}`}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </Container>
    </Section>
  );
}

export default ClientSection;
