import Anchor from "../../ui/Anchor";
import Column from "../../ui/Column";
import Container from "../../ui/Container";
import Div from "../../ui/Div";
import Heading from "../../ui/Heading";
import Icon from "../../ui/Icon";
import Image from "../../ui/Image";
import Paragraph from "../../ui/Paragraph";
import Row from "../../ui/Row";
import Section from "../../ui/Section";
import Span from "../../ui/Span";

function HeroSection() {
  return (
    <Section id="hero" className="hero section">
      <Container>
        <Row className="gy-4">
          <Column className="col-lg-6 order-2 order-lg-1 d-flex flex-column justify-content-center">
            <Heading level={1} dataAos="fade-up">
              Streamline Employee Performance with EABIL
            </Heading>
            <Paragraph dataAos="fade-up" dataAosDelay="100">
              EABIL empowers companies to efficiently manage employee
              performance reporting, Aadhaar-based verification, role-based
              access, and subscription control — all in one secure platform.
            </Paragraph>
            <Div
              className="d-flex flex-column flex-md-row"
              dataAos="fade-up"
              dataAosDelay="200"
            >
              <Anchor href="#about" className="btn-get-started">
                Get Started <Icon className="bi bi-arrow-right"></Icon>
              </Anchor>
              <Anchor
                href="https://www.youtube.com/watch?v=Y7f98aduVJ8"
                className="glightbox btn-watch-video d-flex align-items-center justify-content-center ms-0 ms-md-4 mt-4 mt-md-0"
              >
                <Icon className="bi bi-play-circle"></Icon>
                <Span>Watch Video</Span>
              </Anchor>
            </Div>
          </Column>
          <Column
            className="col-lg-6 order-1 order-lg-2 hero-img"
            data-aos="zoom-out"
          >
            <Image
              src="/cibil-hero-img.jpg"
              className="img-fluid animated"
              alt=""
            />
          </Column>
        </Row>
      </Container>
    </Section>
  );
}

export default HeroSection;
