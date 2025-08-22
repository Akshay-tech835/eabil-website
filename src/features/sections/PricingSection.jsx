import Break from "../../ui/Break";
import Column from "../../ui/Column";
import Container from "../../ui/Container";
import Div from "../../ui/Div";
import Heading from "../../ui/Heading";
import Paragraph from "../../ui/Paragraph";
import PricingCard from "../../ui/PricingCard";
import Row from "../../ui/Row";
import Section from "../../ui/Section";
import Span from "../../ui/Span";
import UnorderedList from "../../ui/UnorderedList";
import ListItem from "../../ui/ListItem";
import Anchor from "../../ui/Anchor";
import Icon from "../../ui/Icon";

function PricingSection() {
  return (
    <Section id="pricing" className="pricing">
      <Container className="section-title" dataAos="fade-up">
        <Heading level={2}>EABIL Score Plans</Heading>
        <Paragraph>
          Choose the best plan to monitor and improve your credit score.
          <Break />
        </Paragraph>
      </Container>

      <Container>
        <Row className="gy-4">
          <Column
            className="col-lg-3 col-md-6"
            dataAos="zoom-in"
            dataAosDelay="100"
          >
            <PricingCard>
              <Heading level={3} style={{ color: "#20c997" }}>
                Basic Plan
              </Heading>
              <Div className="price">
                <sup>$</sup>0<Span> / mo</Span>
              </Div>
              <Div className="icon">
                <Icon className="bi bi-box" style={{ color: "#20c997" }}></Icon>
              </Div>
              <UnorderedList>
                <ListItem>Free Credit Score Check</ListItem>
                <ListItem>Basic Credit Report</ListItem>
                <ListItem>Email Alerts for Score Changes</ListItem>
                <ListItem className="na">Personalized Insights</ListItem>
                <ListItem className="na">Dedicated Support</ListItem>
              </UnorderedList>
              <Anchor href="#" className="btn-buy">
                Get Started
              </Anchor>
            </PricingCard>
          </Column>

          <Column
            className="col-lg-3 col-md-6"
            dataAos="zoom-in"
            dataAosDelay="200"
          >
            <PricingCard>
              <Span className="featured">Most Popular</Span>
              <Heading level={3} style={{ color: "#0dcaf0" }}>
                Standard Plan
              </Heading>
              <Div className="price">
                <sup>$</sup>9.99<Span> / mo</Span>
              </Div>
              <Div className="icon">
                <Icon
                  className="bi bi-send"
                  style={{ color: "#0dcaf0" }}
                ></Icon>
              </Div>
              <UnorderedList>
                <ListItem>Monthly Credit Score Updates</ListItem>
                <ListItem>Detailed Credit Report</ListItem>
                <ListItem>Email & SMS Alerts</ListItem>
                <ListItem>Basic Credit Improvement Tips</ListItem>
                <ListItem className="na">One-on-One Consultation</ListItem>
              </UnorderedList>
              <Anchor href="#" className="btn-buy">
                Subscribe
              </Anchor>
            </PricingCard>
          </Column>

          <Column
            className="col-lg-3 col-md-6"
            dataAos="zoom-in"
            dataAosDelay="300"
          >
            <PricingCard>
              <Heading level={3} style={{ color: "#fd7e14" }}>
                Premium Plan
              </Heading>
              <Div className="price">
                <sup>$</sup>19.99<Span> / mo</Span>
              </Div>
              <Div className="icon">
                <Icon
                  className="bi bi-airplane"
                  style={{ color: "#fd7e14" }}
                ></Icon>
              </Div>
              <UnorderedList>
                <ListItem>Weekly Credit Score Updates</ListItem>
                <ListItem>In-depth Credit Analysis</ListItem>
                <ListItem>Email & SMS Alerts</ListItem>
                <ListItem>Credit Score Simulation</ListItem>
                <ListItem>Fraud Protection Alerts</ListItem>
              </UnorderedList>
              <Anchor href="#" className="btn-buy">
                Subscribe
              </Anchor>
            </PricingCard>
          </Column>

          <Column
            className="col-lg-3 col-md-6"
            dataAos="zoom-in"
            dataAosDelay="400"
          >
            <PricingCard>
              <Heading level={3} style={{ color: "#0d6efd" }}>
                Ultimate Plan
              </Heading>
              <Div className="price">
                <sup>$</sup>29.99<Span> / mo</Span>
              </Div>
              <Div className="icon">
                <Icon
                  className="bi bi-rocket"
                  style={{ color: "#0d6efd" }}
                ></Icon>
              </Div>
              <UnorderedList>
                <ListItem>Real-time Credit Score Updates</ListItem>
                <ListItem>Expert Credit Counseling</ListItem>
                <ListItem>Priority Support</ListItem>
                <ListItem>Fraud Protection & Recovery</ListItem>
                <ListItem>Personalized Financial Planning</ListItem>
              </UnorderedList>
              <Anchor href="#" className="btn-buy">
                Subscribe
              </Anchor>
            </PricingCard>
          </Column>
        </Row>
      </Container>
    </Section>
  );
}

export default PricingSection;
