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
import TeamMember from "../../ui/TeamMember";

function TeamSection() {
  return (
    <Section id="team" className="team">
      <Container className="section-title" dataAos="fade-up">
        <Heading level={2}>Our Team</Heading>
        <Paragraph>Meet the Experts Behind EABIL Insights</Paragraph>
      </Container>

      <Container>
        <Row className="gy-4">
          <Column
            className="col-lg-3 col-md-6 d-flex align-items-stretch"
            dataAos="fade-up"
            dataAosDelay="100"
          >
            <TeamMember>
              <Div className="member-img">
                <Image
                  src="/img/team/team-1.jpg"
                  className="img-fluid"
                  alt="CEO"
                />
                <Div className="social">
                  <Anchor href="">
                    <Icon className="bi bi-twitter-x"></Icon>
                  </Anchor>
                  <Anchor href="">
                    <Icon className="bi bi-facebook"></Icon>
                  </Anchor>
                  <Anchor href="">
                    <Icon className="bi bi-instagram"></Icon>
                  </Anchor>
                  <Anchor href="">
                    <Icon className="bi bi-linkedin"></Icon>
                  </Anchor>
                </Div>
              </Div>
              <Div className="member-info">
                <Heading level={4}>Rajesh Kumar</Heading>
                <Span>Chief Executive Officer</Span>
                <Paragraph>
                  A visionary leader in financial analytics, bringing years of
                  expertise in credit risk assessment and EABIL score
                  management.
                </Paragraph>
              </Div>
            </TeamMember>
          </Column>

          <Column
            className="col-lg-3 col-md-6 d-flex align-items-stretch"
            dataAos="fade-up"
            dataAosDelay="200"
          >
            <TeamMember>
              <Div className="member-img">
                <Image
                  src="/img/team/team-2.jpg"
                  className="img-fluid"
                  alt="Product Manager"
                />
                <Div className="social">
                  <Anchor href="">
                    <Icon className="bi bi-twitter-x"></Icon>
                  </Anchor>
                  <Anchor href="">
                    <Icon className="bi bi-facebook"></Icon>
                  </Anchor>
                  <Anchor href="">
                    <Icon className="bi bi-instagram"></Icon>
                  </Anchor>
                  <Anchor href="">
                    <Icon className="bi bi-linkedin"></Icon>
                  </Anchor>
                </Div>
              </Div>
              <Div className="member-info">
                <Heading level={4}>Anita Sharma</Heading>
                <Span>Product Manager</Span>
                <Paragraph>
                  Oversees the development of innovative financial solutions,
                  ensuring seamless integration of EABIL score analysis tools.
                </Paragraph>
              </Div>
            </TeamMember>
          </Column>

          <Column
            className="col-lg-3 col-md-6 d-flex align-items-stretch"
            dataAos="fade-up"
            dataAosDelay="300"
          >
            <TeamMember>
              <Div className="member-img">
                <Image
                  src="/img/team/team-3.jpg"
                  className="img-fluid"
                  alt="CTO"
                />
                <Div className="social">
                  <Anchor href="">
                    <Icon className="bi bi-twitter-x"></Icon>
                  </Anchor>
                  <Anchor href="">
                    <Icon className="bi bi-facebook"></Icon>
                  </Anchor>
                  <Anchor href="">
                    <Icon className="bi bi-instagram"></Icon>
                  </Anchor>
                  <Anchor href="">
                    <Icon className="bi bi-linkedin"></Icon>
                  </Anchor>
                </Div>
              </Div>
              <Div className="member-info">
                <Heading level={4}>Vikram Mehta</Heading>
                <Span>Chief Technology Officer</Span>
                <Paragraph>
                  Leads the technology initiatives, ensuring cutting-edge
                  security and performance in financial data analytics.
                </Paragraph>
              </Div>
            </TeamMember>
          </Column>

          <Column
            className="col-lg-3 col-md-6 d-flex align-items-stretch"
            dataAos="fade-up"
            dataAosDelay="400"
          >
            <TeamMember className="team-member">
              <Div className="member-img">
                <Image
                  src="/img/team/team-4.jpg"
                  className="img-fluid"
                  alt="Financial Analyst"
                />
                <Div className="social">
                  <Anchor href="">
                    <Icon className="bi bi-twitter-x"></Icon>
                  </Anchor>
                  <Anchor href="">
                    <Icon className="bi bi-facebook"></Icon>
                  </Anchor>
                  <Anchor href="">
                    <Icon className="bi bi-instagram"></Icon>
                  </Anchor>
                  <Anchor href="">
                    <Icon className="bi bi-linkedin"></Icon>
                  </Anchor>
                </Div>
              </Div>
              <Div className="member-info">
                <Heading level={4}>Neha Verma</Heading>
                <Span>Senior Financial Analyst</Span>
                <Paragraph>
                  Specializes in credit risk assessment and financial planning,
                  helping clients improve their EABIL scores.
                </Paragraph>
              </Div>
            </TeamMember>
          </Column>
        </Row>
      </Container>
    </Section>
  );
}

export default TeamSection;
