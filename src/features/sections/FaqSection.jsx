import { useState } from "react";

import Column from "../../ui/Column";
import Container from "../../ui/Container";
import FaqContainer from "../../ui/FaqContainer";
import FaqContent from "../../ui/FaqContent";
import FaqItem from "../../ui/FaqItem";
import Heading from "../../ui/Heading";
import Icon from "../../ui/Icon";
import Paragraph from "../../ui/Paragraph";
import Row from "../../ui/Row";
import Section from "../../ui/Section";

function FaqSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const toggleFaq = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const faqData = [
    {
      question: "What is EABIL and who can use it?",
      answer:
        "EABIL is a performance and verification platform for companies to manage employee records, Aadhaar-based verifications, performance reports, and subscriptions. It is ideal for organizations that need streamlined employee management and reporting features.",
    },
    {
      question: "How does employee Aadhaar verification work?",
      answer:
        "EABIL enables companies to verify employee identity using their Aadhaar number. This helps ensure authenticity before adding them to the system or assigning reporting roles.",
    },
    {
      question: "Can I track employee performance reports on a monthly basis?",
      answer:
        "Yes, EABIL provides a structured view of daily and monthly performance reports for each employee, making it easier to evaluate and monitor progress over time.",
    },
  ];

  const faqData2 = [
    {
      question: "What is required to register my company on EABIL?",
      answer:
        "You need to provide company details, upload valid registration documents, and wait for admin validation before accessing EABIL's services.",
    },
    {
      question: "Do I need a subscription to download performance reports?",
      answer:
        "Yes, downloading employee performance reports requires an active subscription. However, you can view reports without a subscription.",
    },
    {
      question: "What if I find an issue in a generated report?",
      answer:
        "EABIL allows you to raise tickets directly from the platform if there's an issue with any performance report. Our support team will address it promptly.",
    },
  ];

  return (
    <Section id="faq" className="faq">
      <Container className="section-title" dataAos="fade-up">
        <Heading level={2}>F.A.Q</Heading>
        <Paragraph>Frequently Asked Questions about EABIL Platform</Paragraph>
      </Container>

      <Container>
        <Row>
          <Column className="col-lg-6" dataAos="fade-up" dataAosDelay="100">
            <FaqContainer>
              {faqData.map((item, index) => (
                <FaqItem
                  key={index}
                  className={activeIndex === index ? "faq-active" : ""}
                >
                  <div className="faq-header" onClick={() => toggleFaq(index)}>
                    <Heading level={3}>{item.question}</Heading>
                    <Icon
                      className={`faq-toggle bi ${
                        activeIndex === index
                          ? "bi-chevron-down"
                          : "bi-chevron-right"
                      }`}
                    ></Icon>
                  </div>
                  {activeIndex === index && (
                    <FaqContent>
                      <Paragraph>{item.answer}</Paragraph>
                    </FaqContent>
                  )}
                </FaqItem>
              ))}
            </FaqContainer>
          </Column>

          <Column className="col-lg-6" dataAos="fade-up" dataAosDelay="200">
            <FaqContainer>
              {faqData2.map((item, index) => (
                <FaqItem
                  key={index}
                  className={activeIndex === index ? "faq-active" : ""}
                >
                  <div className="faq-header" onClick={() => toggleFaq(index)}>
                    <Heading level={3}>{item.question}</Heading>
                    <Icon
                      className={`faq-toggle bi ${
                        activeIndex === index
                          ? "bi-chevron-down"
                          : "bi-chevron-right"
                      }`}
                    ></Icon>
                  </div>
                  {activeIndex === index && (
                    <FaqContent>
                      <Paragraph>{item.answer}</Paragraph>
                    </FaqContent>
                  )}
                </FaqItem>
              ))}
            </FaqContainer>
          </Column>
        </Row>
      </Container>
    </Section>
  );
}

export default FaqSection;
