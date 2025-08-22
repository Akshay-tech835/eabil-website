import Column from "../../ui/Column";
import Container from "../../ui/Container";
import Div from "../../ui/Div";
import Icon from "../../ui/Icon";
import Paragraph from "../../ui/Paragraph";
import Row from "../../ui/Row";
import Section from "../../ui/Section";
import Span from "../../ui/Span";

function StatsSection() {
  return (
    <Section id="stats" className="stats">
      <Container dataAos="fade-up" dataAosDelay="100">
        <Row className="gy-4">
          <Column className="col-lg-3 col-md-6">
            <Div className="stats-item d-flex align-items-center w-100 h-100">
              <Icon className="bi bi-buildings color-blue flex-shrink-0"></Icon>
              <Div>
                <Span
                  purecounterStart="0"
                  purecounterEnd="1200"
                  purecounterDuration="1"
                  className="purecounter"
                ></Span>
                <Paragraph>Companies Registered</Paragraph>
              </Div>
            </Div>
          </Column>

          <Column className="col-lg-3 col-md-6">
            <Div className="stats-item d-flex align-items-center w-100 h-100">
              <Icon
                className="bi bi-person-check color-orange flex-shrink-0"
                style={{ color: "#ee6c20" }}
              ></Icon>
              <Div>
                <Span
                  purecounterStart="0"
                  purecounterEnd="8000"
                  purecounterDuration="1"
                  className="purecounter"
                ></Span>
                <Paragraph>Employees Verified</Paragraph>
              </Div>
            </Div>
          </Column>

          <Column className="col-lg-3 col-md-6">
            <Div className="stats-item d-flex align-items-center w-100 h-100">
              <Icon
                className="bi bi-file-earmark-bar-graph color-green flex-shrink-0"
                style={{ color: "#15be56" }}
              ></Icon>
              <Div>
                <Span
                  purecounterStart="0"
                  purecounterEnd="15000"
                  purecounterDuration="1"
                  className="purecounter"
                ></Span>
                <Paragraph>Reports Generated</Paragraph>
              </Div>
            </Div>
          </Column>

          <Column className="col-lg-3 col-md-6">
            <Div className="stats-item d-flex align-items-center w-100 h-100">
              <Icon
                className="bi bi-life-preserver color-pink flex-shrink-0"
                style={{ color: "#bb0852" }}
              ></Icon>
              <Div>
                <Span
                  purecounterStart="0"
                  purecounterEnd="2200"
                  purecounterDuration="1"
                  className="purecounter"
                ></Span>
                <Paragraph>Tickets Resolved</Paragraph>
              </Div>
            </Div>
          </Column>
        </Row>
      </Container>
    </Section>
  );
}

export default StatsSection;
