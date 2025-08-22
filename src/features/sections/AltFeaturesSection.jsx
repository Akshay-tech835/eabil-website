import Column from "../../ui/Column";
import Container from "../../ui/Container";
import Div from "../../ui/Div";
import Heading from "../../ui/Heading";
import Icon from "../../ui/Icon";
import Image from "../../ui/Image";
import Paragraph from "../../ui/Paragraph";
import Row from "../../ui/Row";
import Section from "../../ui/Section";

function AltFeaturesSection() {
  return (
    <Section id="alt-features" className="alt-features">
      <Container>
        <Row className="gy-5">
          <Column
            className="col-xl-7 d-flex order-2 order-xl-1"
            dataAos="fade-up"
            dataAosDelay="200"
          >
            <Row className="align-self-center gy-5">
              <Column className="col-md-6 icon-box">
                <Icon className="bi bi-person-check-fill"></Icon>
                <Div>
                  <Heading level={4}>Aadhaar-Based Verification</Heading>
                  <Paragraph>
                    Securely verify employee identities using Aadhaar
                    integration to ensure authenticity and trust.
                  </Paragraph>
                </Div>
              </Column>

              <Column className="col-md-6 icon-box">
                <Icon className="bi bi-building-fill-gear"></Icon>
                <Div>
                  <Heading level={4}>Company Dashboard</Heading>
                  <Paragraph>
                    Manage company profiles, subscriptions, and employee roles
                    with a comprehensive dashboard.
                  </Paragraph>
                </Div>
              </Column>

              <Column className="col-md-6 icon-box">
                <Icon className="bi bi-bar-chart-line-fill"></Icon>
                <Div>
                  <Heading level={4}>Performance Reports</Heading>
                  <Paragraph>
                    Generate and view detailed daily and monthly performance
                    reports for employees in real time.
                  </Paragraph>
                </Div>
              </Column>

              <Column className="col-md-6 icon-box">
                <Icon className="bi bi-ticket-perforated-fill"></Icon>
                <Div>
                  <Heading level={4}>Issue Ticketing</Heading>
                  <Paragraph>
                    Raise and track issues related to reports and employee
                    activity with an integrated ticketing system.
                  </Paragraph>
                </Div>
              </Column>

              <Column className="col-md-6 icon-box">
                <Icon className="bi bi-shield-lock-fill"></Icon>
                <Div>
                  <Heading level={4}>Secure Access</Heading>
                  <Paragraph>
                    Ensure platform security with role-based access controls and
                    encrypted data storage.
                  </Paragraph>
                </Div>
              </Column>

              <Column className="col-md-6 icon-box">
                <Icon className="bi bi-file-earmark-arrow-down-fill"></Icon>
                <Div>
                  <Heading level={4}>Report Downloads</Heading>
                  <Paragraph>
                    Enable download of employee reports, available only for
                    subscribed companies.
                  </Paragraph>
                </Div>
              </Column>
            </Row>
          </Column>

          <Column
            className="col-xl-5 d-flex align-items-center order-1 order-xl-2"
            dataAos="fade-up"
            dataAosDelay="100"
          >
            <Image
              src="/img/alt-features.png"
              className="img-fluid"
              alt="EABIL Features"
            />
          </Column>
        </Row>
      </Container>
    </Section>
  );
}

export default AltFeaturesSection;
