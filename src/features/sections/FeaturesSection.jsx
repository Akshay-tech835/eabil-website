import Break from "../../ui/Break";
import Column from "../../ui/Column";
import Container from "../../ui/Container";
import Div from "../../ui/Div";
import Heading from "../../ui/Heading";
import Icon from "../../ui/Icon";
import Image from "../../ui/Image";
import Paragraph from "../../ui/Paragraph";
import Row from "../../ui/Row";
import Section from "../../ui/Section";

function FeaturesSection() {
  return (
    <Section id="features" className="features">
      <Container className="section-title" dataAos="fade-up">
        <Heading level={2}>Key Features</Heading>
        <Paragraph>
          Discover how EABIL helps companies manage employee verification,
          monitor performance, and stay compliant.
          <Break />
        </Paragraph>
      </Container>

      <Container>
        <Row className="gy-5">
          <Column className="col-xl-6" dataAos="zoom-out" dataAosDelay="100">
            <Image
              src="/img/features.png"
              className="img-fluid"
              alt="EABIL Features"
            />
          </Column>

          <Column className="col-xl-6 d-flex">
            <Row className="align-self-center gy-4">
              <Column className="col-md-6" dataAos="fade-up" dataAosDelay="200">
                <Div className="feature-box d-flex align-items-center">
                  <Icon className="bi bi-check"></Icon>
                  <Heading level={3}>Company Onboarding & Validation</Heading>
                </Div>
              </Column>

              <Column className="col-md-6" dataAos="fade-up" dataAosDelay="300">
                <Div className="feature-box d-flex align-items-center">
                  <Icon className="bi bi-check"></Icon>
                  <Heading level={3}>Subscription Management</Heading>
                </Div>
              </Column>

              <Column className="col-md-6" dataAos="fade-up" dataAosDelay="400">
                <Div className="feature-box d-flex align-items-center">
                  <Icon className="bi bi-check"></Icon>
                  <Heading level={3}>Employee Aadhaar Verification</Heading>
                </Div>
              </Column>

              <Column className="col-md-6" dataAos="fade-up" dataAosDelay="500">
                <Div className="feature-box d-flex align-items-center">
                  <Icon className="bi bi-check"></Icon>
                  <Heading level={3}>Daily Performance Reporting</Heading>
                </Div>
              </Column>

              <Column className="col-md-6" dataAos="fade-up" dataAosDelay="600">
                <Div className="feature-box d-flex align-items-center">
                  <Icon className="bi bi-check"></Icon>
                  <Heading level={3}>Monthly Report Insights</Heading>
                </Div>
              </Column>

              <Column className="col-md-6" dataAos="fade-up" dataAosDelay="700">
                <Div className="feature-box d-flex align-items-center">
                  <Icon className="bi bi-check"></Icon>
                  <Heading level={3}>Issue Ticketing System</Heading>
                </Div>
              </Column>

              <Column className="col-md-6" dataAos="fade-up" dataAosDelay="800">
                <Div className="feature-box d-flex align-items-center">
                  <Icon className="bi bi-check"></Icon>
                  <Heading level={3}>Secure Report Downloads</Heading>
                </Div>
              </Column>

              <Column className="col-md-6" dataAos="fade-up" dataAosDelay="900">
                <Div className="feature-box d-flex align-items-center">
                  <Icon className="bi bi-check"></Icon>
                  <Heading level={3}>Role-based Access Control</Heading>
                </Div>
              </Column>
            </Row>
          </Column>
        </Row>
      </Container>
    </Section>
  );
}

export default FeaturesSection;
