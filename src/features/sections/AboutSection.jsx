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

function AboutSection() {
  return (
    <Section id="about" className="about">
      <Container dataAos="fade-up">
        <Row className="gx-0">
          <Column
            className="col-lg-6 d-flex flex-column justify-content-center"
            dataAos="fade-up"
            dataAosDelay="200"
          >
            <Div className="content">
              <Heading level={3}>Who We Are</Heading>
              <Heading level={2}>
                A Complete Employee Management & Reporting Platform
              </Heading>
              <Paragraph>
                EABIL is a comprehensive solution designed to help companies
                manage employee data, Aadhaar verification, and performance
                reporting efficiently. Our platform supports subscription-based
                access, secure employee onboarding, and role-based permissions
                including Reporter functionalities. With EABIL, companies can
                generate daily and monthly performance reports and allow
                employees to raise issues through a robust ticketing system.
              </Paragraph>
              <Div className="text-center text-lg-start">
                <Anchor
                  href="#"
                  className="btn-read-more d-inline-flex align-items-center justify-content-center align-self-center"
                >
                  <Span>Read More</Span>
                  <Icon className="bi bi-arrow-right"></Icon>
                </Anchor>
              </Div>
            </Div>
          </Column>

          <Column
            className="col-lg-6 d-flex align-items-center"
            data-aos="zoom-out"
            data-aos-delay="200"
          >
            <Image src="/img/about.jpg" className="img-fluid" alt="" />
          </Column>
        </Row>
      </Container>
    </Section>
  );
}

export default AboutSection;
