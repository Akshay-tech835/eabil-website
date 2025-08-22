import Anchor from "../../ui/Anchor";
import Column from "../../ui/Column";
import Container from "../../ui/Container";
import Div from "../../ui/Div";
import Heading from "../../ui/Heading";
import HorizontalLine from "../../ui/HorizontalLine";
import Icon from "../../ui/Icon";
import Image from "../../ui/Image";
import Paragraph from "../../ui/Paragraph";
import PostContent from "../../ui/PostContent";
import PostItem from "../../ui/PostItem";
import PostImg from "../../ui/PostImg";
import Row from "../../ui/Row";
import Section from "../../ui/Section";
import Span from "../../ui/Span";

function RecentPostsSection() {
  return (
    <Section id="recent-posts" className="recent-posts">
      <Container className="section-title" dataAos="fade-up">
        <Heading level={2}>EABIL Platform Insights & Tips</Heading>
        <Paragraph>
          Stay up to date with how EABIL helps companies manage employees,
          performance, and reports effectively.
        </Paragraph>
      </Container>

      <Container>
        <Row className="gy-5">
          <Column className="col-xl-4 col-md-6">
            <PostItem
              className="position-relative h-100"
              dataAos="fade-up"
              dataAosDelay="100"
            >
              <PostImg className="position-relative overflow-hidden">
                <Image
                  src="/img/blog/blog-1.jpg"
                  className="img-fluid"
                  alt=""
                />
                <Span className="post-date">March 22</Span>
              </PostImg>

              <PostContent className="d-flex flex-column">
                <Heading level={3} className="post-title">
                  How EABIL Streamlines Employee Verification with Aadhaar
                </Heading>

                <Div className="meta d-flex align-items-center">
                  <Div className="d-flex align-items-center">
                    <Icon className="bi bi-person"></Icon>{" "}
                    <Span className="ps-2">Rajesh Kumar</Span>
                  </Div>
                  <Span className="px-3 text-black-50">/</Span>
                  <Div className="d-flex align-items-center">
                    <Icon className="bi bi-folder2"></Icon>{" "}
                    <Span className="ps-2">Digital Identity</Span>
                  </Div>
                </Div>

                <HorizontalLine />

                <Anchor href="/blog" className="readmore stretched-link">
                  <Span>Read More</Span>
                  <Icon className="bi bi-arrow-right"></Icon>
                </Anchor>
              </PostContent>
            </PostItem>
          </Column>

          <Column className="col-xl-4 col-md-6">
            <PostItem
              className="position-relative h-100"
              dataAos="fade-up"
              dataAosDelay="200"
            >
              <PostImg className="position-relative overflow-hidden">
                <Image
                  src="/img/blog/blog-2.jpg"
                  className="img-fluid"
                  alt=""
                />
                <Span className="post-date">April 10</Span>
              </PostImg>

              <PostContent className="post-content d-flex flex-column">
                <Heading level={3} className="post-title">
                  Monthly Performance Reports: How EABIL Empowers Managers
                </Heading>

                <Div className="meta d-flex align-items-center">
                  <Div className="d-flex align-items-center">
                    <Icon className="bi bi-person"></Icon>{" "}
                    <Span className="ps-2">Anita Sharma</Span>
                  </Div>
                  <Span className="px-3 text-black-50">/</Span>
                  <Div className="d-flex align-items-center">
                    <Icon className="bi bi-folder2"></Icon>{" "}
                    <Span className="ps-2">Employee Insights</Span>
                  </Div>
                </Div>

                <HorizontalLine />

                <Anchor href="/blog" className="readmore stretched-link">
                  <Span>Read More</Span>
                  <Icon className="bi bi-arrow-right"></Icon>
                </Anchor>
              </PostContent>
            </PostItem>
          </Column>

          <Column className="col-xl-4 col-md-6" dataAos="fade-up" dataAosDelay="300">
            <PostItem className="position-relative h-100">
              <PostImg className="position-relative overflow-hidden">
                <Image
                  src="/img/blog/blog-3.jpg"
                  className="img-fluid"
                  alt=""
                />
                <Span className="post-date">May 05</Span>
              </PostImg>

              <PostContent className="d-flex flex-column">
                <Heading level={3} className="post-title">
                  Avoid These Mistakes When Raising Report Tickets in EABIL
                </Heading>

                <Div className="meta d-flex align-items-center">
                  <Div className="d-flex align-items-center">
                    <Icon className="bi bi-person"></Icon>{" "}
                    <Span className="ps-2">Vikram Rao</Span>
                  </Div>
                  <Span className="px-3 text-black-50">/</Span>
                  <Div className="d-flex align-items-center">
                    <Icon className="bi bi-folder2"></Icon>{" "}
                    <Span className="ps-2">Support & Helpdesk</Span>
                  </Div>
                </Div>

                <HorizontalLine />

                <Anchor href="/blog" className="readmore stretched-link">
                  <Span>Read More</Span>
                  <Icon className="bi bi-arrow-right"></Icon>
                </Anchor>
              </PostContent>
            </PostItem>
          </Column>
        </Row>
      </Container>
    </Section>
  );
}

export default RecentPostsSection;
