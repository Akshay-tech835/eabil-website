import { useEffect, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import Break from "../../ui/Break";
import Container from "../../ui/Container";
import Div from "../../ui/Div";
import Heading from "../../ui/Heading";
import Icon from "../../ui/Icon";
import Image from "../../ui/Image";
import Paragraph from "../../ui/Paragraph";
import Section from "../../ui/Section";
import Star from "../../ui/Star";

function TestimonialSection() {
  const swiperRef = useRef(null);

  useEffect(() => {
    if (swiperRef.current && swiperRef.current.swiper) {
      swiperRef.current.swiper.slideTo(2, 0);
    }
  }, []);

  const testimonials = [
    {
      name: "Ravi Malhotra",
      role: "Company HR Manager",
      img: "/img/testimonials/testimonials-1.jpg",
      review:
        "EABIL simplified employee onboarding and Aadhaar verification for us. The entire process is smooth, secure, and lightning fast!",
    },
    {
      name: "Anita D’Souza",
      role: "Startup Founder",
      img: "/img/testimonials/testimonials-2.jpg",
      review:
        "We use EABIL’s subscription and reporting tools daily. It’s intuitive and makes compliance and employee tracking effortless.",
    },
    {
      name: "Suresh Iyer",
      role: "Finance Head, SME",
      img: "/img/testimonials/testimonials-3.jpg",
      review:
        "The daily performance reports and ticket-raising feature make employee management transparent and accountable. EABIL is a game changer!",
    },
    {
      name: "Meena Raghavan",
      role: "Tech Lead",
      img: "/img/testimonials/testimonials-4.jpg",
      review:
        "As a designated reporter, adding employees and tracking their reports has never been easier. EABIL’s dashboard is spot-on.",
    },
    {
      name: "Aditya Sharma",
      role: "Compliance Officer",
      img: "/img/testimonials/testimonials-5.jpg",
      review:
        "Our audit prep has become seamless with EABIL. Monthly and daily reports are neatly structured and easy to retrieve.",
    },
  ];

  return (
    <Section id="testimonials" className="testimonials">
      <Container className="section-title" dataAos="fade-up">
        <Heading level={2}>Testimonials</Heading>
        <Paragraph>
          What our users say about EABIL
          <Break />
        </Paragraph>
      </Container>

      <Container dataAos="fade-up" dataAosDelay="100">
        <Swiper
          ref={swiperRef}
          className="init-swiper"
          modules={[Autoplay, Pagination]}
          loop={true}
          speed={600}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
            reverseDirection: true,
          }}
          slidesPerView="auto"
          pagination={{ clickable: true }}
          dir="rtl"
          breakpoints={{
            320: { slidesPerView: 1, spaceBetween: 40 },
            1200: { slidesPerView: 3, spaceBetween: 1 },
          }}
        >
          {testimonials.map((testimonial, index) => (
            <SwiperSlide key={index}>
              <Div className="testimonial-item">
                <Star>
                  {[...Array(5)].map((_, i) => (
                    <Icon key={i} className="bi bi-star-fill"></Icon>
                  ))}
                </Star>
                <Paragraph>{testimonial.review}</Paragraph>
                <Div className="profile mt-auto">
                  <Image
                    src={testimonial.img}
                    className="testimonial-img"
                    alt={testimonial.name}
                  />
                  <Heading level={3}>{testimonial.name}</Heading>
                  <Heading level={4}>{testimonial.role}</Heading>
                </Div>
              </Div>
            </SwiperSlide>
          ))}
        </Swiper>
      </Container>
    </Section>
  );
}

export default TestimonialSection;
