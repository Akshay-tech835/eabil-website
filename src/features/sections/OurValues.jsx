import Break from "../../ui/Break";
import Card from "../../ui/Card";
import Column from "../../ui/Column";
import Container from "../../ui/Container";
import Heading from "../../ui/Heading";
import Image from "../../ui/Image";
import Paragraph from "../../ui/Paragraph";
import Row from "../../ui/Row";
import Section from "../../ui/Section";

function OurValues() {
  return (
    <Section id="values" className="values">
      <Container className="section-title" data-aos="fade-up">
        <Heading level={2}>Our Values</Heading>
        <Paragraph>
          Core principles that power EABIL's mission
          <Break />
        </Paragraph>
      </Container>

      <Container>
        <Row className="gy-4">
          <Column className="col-lg-4" data-aos="fade-up" data-aos-delay="100">
            <Card>
              <Image
                src="/Integrity-Transparency.jpg"
                className="img-fluid"
                alt=""
              />
              <Heading level={3}>Integrity & Transparency</Heading>
              <Paragraph>
                We ensure fair validation of companies and employees through a
                transparent process, including document verification and
                Aadhaar-based authentication.
              </Paragraph>
            </Card>
          </Column>

          <Column className="col-lg-4" data-aos="fade-up" data-aos-delay="200">
            <Card>
              <Image src="/Empowerment.jpg" className="img-fluid" alt="" />
              <Heading level={3}>Empowering Workplaces</Heading>
              <Paragraph>
                EABIL empowers organizations to manage teams effectively, assign
                reporting roles, and track employee performance with structured
                daily and monthly reports.
              </Paragraph>
            </Card>
          </Column>

          <Column className="col-lg-4" data-aos="fade-up" data-aos-delay="300">
            <Card>
              <Image
                src="/Customer-Centric-Approach.jpg"
                className="img-fluid"
                alt=""
              />
              <Heading level={3}>Customer-First Approach</Heading>
              <Paragraph>
                From subscription-based access to seamless issue resolution via
                tickets, we prioritize our users' experience with responsive
                support and continuous improvements.
              </Paragraph>
            </Card>
          </Column>
        </Row>
      </Container>
    </Section>
  );
}

export default OurValues;
