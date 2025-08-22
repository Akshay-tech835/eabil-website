import Anchor from "../../ui/Anchor";
import Break from "../../ui/Break";
import Column from "../../ui/Column";
import Container from "../../ui/Container";
import Div from "../../ui/Div";
import Heading from "../../ui/Heading";
import Icon from "../../ui/Icon";
import Paragraph from "../../ui/Paragraph";
import Row from "../../ui/Row";
import Section from "../../ui/Section";
import Span from "../../ui/Span";

function ServicesSection() {
  return (
    <Section id="services" className="services">
      <Container className="section-title" data-aos="fade-up">
        <Heading level={2}>Our EABIL Services</Heading>
        <Paragraph>
          Discover how EABIL empowers your company with efficient employee
          management, performance tracking, and secure reporting.
          <Break />
        </Paragraph>
      </Container>

      <Container>
        <Row className="gy-4">
          <Column
            className="col-lg-4 col-md-6"
            dataAos="fade-up"
            dataAosDelay="100"
          >
            <Div className="service-item item-cyan position-relative">
              <Icon className="bi bi-briefcase icon"></Icon>
              <Heading level={3}>Company Registration</Heading>
              <Paragraph>
                Register your company on the EABIL platform to unlock access to
                employee onboarding, subscriptions, and performance tools.
              </Paragraph>
              <Anchor href="#" className="read-more stretched-link">
                <Span>Read More</Span>{" "}
                <Icon className="bi bi-arrow-right"></Icon>
              </Anchor>
            </Div>
          </Column>

          <Column
            className="col-lg-4 col-md-6"
            dataAos="fade-up"
            dataAosDelay="200"
          >
            <Div className="service-item item-orange position-relative">
              <Icon className="bi bi-person-vcard icon"></Icon>
              <Heading level={3}>Aadhaar-based Employee Verification</Heading>
              <Paragraph>
                Seamlessly verify employees using their Aadhaar number to ensure
                authenticity and compliance.
              </Paragraph>
              <Anchor href="#" className="read-more stretched-link">
                <Span>Read More</Span>{" "}
                <Icon className="bi bi-arrow-right"></Icon>
              </Anchor>
            </Div>
          </Column>

          <Column
            className="col-lg-4 col-md-6"
            dataAos="fade-up"
            dataAosDelay="300"
          >
            <Div className="service-item item-teal position-relative">
              <Icon className="bi bi-bar-chart-line icon"></Icon>
              <Heading level={3}>Daily Performance Reporting</Heading>
              <Paragraph>
                Track employee performance daily with customizable metrics and
                ensure team productivity remains high.
              </Paragraph>
              <Anchor href="#" className="read-more stretched-link">
                <Span>Read More</Span>{" "}
                <Icon className="bi bi-arrow-right"></Icon>
              </Anchor>
            </Div>
          </Column>

          <Column
            className="col-lg-4 col-md-6"
            dataAos="fade-up"
            dataAosDelay="400"
          >
            <Div className="service-item item-red position-relative">
              <Icon className="bi bi-calendar3 icon"></Icon>
              <Heading level={3}>Monthly Report Management</Heading>
              <Paragraph>
                Access, review, and download comprehensive monthly reports on
                employee performance and attendance.
              </Paragraph>
              <Anchor href="#" className="read-more stretched-link">
                <Span>Read More</Span>{" "}
                <Icon className="bi bi-arrow-right"></Icon>
              </Anchor>
            </Div>
          </Column>

          <Column
            className="col-lg-4 col-md-6"
            dataAos="fade-up"
            dataAosDelay="500"
          >
            <Div className="service-item item-indigo position-relative">
              <Icon className="bi bi-ticket-detailed icon"></Icon>
              <Heading level={3}>Report Issue Ticketing</Heading>
              <Paragraph>
                Raise and manage tickets if there are discrepancies or issues in
                employee performance reports.
              </Paragraph>
              <Anchor href="#" className="read-more stretched-link">
                <Span>Read More</Span>{" "}
                <Icon className="bi bi-arrow-right"></Icon>
              </Anchor>
            </Div>
          </Column>

          <Column
            className="col-lg-4 col-md-6"
            dataAos="fade-up"
            dataAosDelay="600"
          >
            <Div className="service-item item-pink position-relative">
              <Icon className="bi bi-file-earmark-lock icon"></Icon>
              <Heading level={3}>Subscription & Report Access</Heading>
              <Paragraph>
                Purchase and manage subscriptions to enable report generation
                and access exclusive performance data.
              </Paragraph>
              <Anchor href="#" className="read-more stretched-link">
                <Span>Read More</Span>{" "}
                <Icon className="bi bi-arrow-right"></Icon>
              </Anchor>
            </Div>
          </Column>
        </Row>
      </Container>
    </Section>
  );
}

export default ServicesSection;
