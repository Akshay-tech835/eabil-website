import Container from "../ui/Container";
import FooterNewsletter from "../ui/FooterNewsletter";
import Footer from "../ui/Footer";
import Row from "../ui/Row";
import Column from "../ui/Column";
import Heading from "../ui/Heading";
import Paragraph from "../ui/Paragraph";
import Form from "../ui/Form";
import Div from "../ui/Div";
import Loading from "../ui/Loading";
import Anchor from "../ui/Anchor";
import Span from "../ui/Span";
import Strong from "../ui/Strong";
import UnorderedList from "../ui/UnorderedList";
import ListItem from "../ui/ListItem";
import Icon from "../ui/Icon";
import { useForm } from "react-hook-form";
import Input from "../ui/Input";

function FooterMenu() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log("Form Submitted:", data);
  };

  return (
    <Footer>
      <FooterNewsletter>
        <Container>
          <Row className="justify-content-center text-center">
            <Column className="col-lg-6">
              <Heading level={4}>Stay Updated with EABIL</Heading>
              <Paragraph>
                Subscribe to receive updates on company compliance, employee
                performance tools, and feature releases directly in your inbox.
              </Paragraph>
              <Form
                onSubmit={handleSubmit(onSubmit)}
                className="php-email-form"
              >
                <Div className="newsletter-form">
                  <Input
                    type="email"
                    name="email"
                    className={`form-control ${
                      errors.email ? "is-invalid" : ""
                    }`}
                    {...register("email", {
                      required: "Email is required",
                      pattern: {
                        value:
                          /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
                        message: "Enter a valid email address",
                      },
                    })}
                  />
                  <Input type="submit" value="Subscribe" />
                </Div>
                {errors.email && (
                  <Div className="text-danger">{errors.email.message}</Div>
                )}
                <Loading className="loading">Loading</Loading>
                <Div className="error-message"></Div>
                <Div className="sent-message">
                  Your subscription request has been sent. Thank you!
                </Div>
              </Form>
            </Column>
          </Row>
        </Container>
      </FooterNewsletter>

      <Container className="footer-top">
        <Row className="gy-4">
          <Column className="col-lg-4 col-md-6 footer-about">
            <Anchor href="/" className="d-flex align-items-center">
              <Span className="sitename">
                {" "}
                <img
                  src="/eabil-logo.png"
                  alt="EBIL Logo"
                  className="sitename"
                  height={48}
                />
              </Span>
            </Anchor>
            <Div className="footer-contact pt-3">
              <Paragraph>123 Digital Solutions Lane</Paragraph>
              <Paragraph>Bangalore, India 560001</Paragraph>
              <Paragraph className="mt-3">
                <Strong>Phone:</Strong> <Span>+91 98765 43210</Span>
              </Paragraph>
              <Paragraph>
                <Strong>Email:</Strong> <Span>support@eabilconnect.com</Span>
              </Paragraph>
            </Div>
          </Column>

          <Column className="col-lg-2 col-md-3 footer-links">
            <Heading level={4}>Quick Links</Heading>
            <UnorderedList>
              <ListItem>
                <Icon className="bi bi-chevron-right"></Icon>{" "}
                <Anchor href="/">Home</Anchor>
              </ListItem>
              <ListItem>
                <Icon className="bi bi-chevron-right"></Icon>{" "}
                <Anchor href="/about">About EABIL</Anchor>
              </ListItem>
              <ListItem>
                <Icon className="bi bi-chevron-right"></Icon>{" "}
                <Anchor href="/subscriptions">Subscriptions</Anchor>
              </ListItem>
              <ListItem>
                <Icon className="bi bi-chevron-right"></Icon>{" "}
                <Anchor href="/privacy">Privacy Policy</Anchor>
              </ListItem>
            </UnorderedList>
          </Column>

          <Column className="col-lg-2 col-md-3 footer-links">
            <Heading level={4}>Platform Features</Heading>
            <UnorderedList>
              <ListItem>
                <Icon className="bi bi-chevron-right"></Icon>{" "}
                <Anchor href="/registration">Company Registration</Anchor>
              </ListItem>
              <ListItem>
                <Icon className="bi bi-chevron-right"></Icon>{" "}
                <Anchor href="/employees">Employee Management</Anchor>
              </ListItem>
              <ListItem>
                <Icon className="bi bi-chevron-right"></Icon>{" "}
                <Anchor href="/reports">Performance Reports</Anchor>
              </ListItem>
              <ListItem>
                <Icon className="bi bi-chevron-right"></Icon>{" "}
                <Anchor href="/tickets">Raise Tickets</Anchor>
              </ListItem>
            </UnorderedList>
          </Column>

          <Column className="col-lg-4 col-md-12">
            <Heading level={4}>Follow Us</Heading>
            <Paragraph>
              Stay connected for the latest updates in employee performance and
              company compliance tracking.
            </Paragraph>
            <Div className="social-links d-flex">
              <Anchor href="https://x.com/eabilindia">
                <Icon className="bi bi-twitter-x"></Icon>
              </Anchor>
              <Anchor href="https://www.facebook.com/profile.php?id=61576750173340">
                <Icon className="bi bi-facebook"></Icon>
              </Anchor>
              <Anchor href="https://www.instagram.com/eabil_india/">
                <Icon className="bi bi-instagram"></Icon>
              </Anchor>
              {/* <Anchor href="#">
                <Icon className="bi bi-linkedin"></Icon>
              </Anchor> */}
            </Div>
          </Column>
        </Row>
      </Container>

      <Container className="copyright text-center mt-4">
        <Paragraph>
          © <Span>{new Date().getFullYear()}</Span>{" "}
          <Strong className="px-1 sitename">EABIL</Strong>{" "}
          <Span>All Rights Reserved</Span>
        </Paragraph>
        <Div className="credits">
          Designed & developed by <Anchor href="#">EABIL Team</Anchor>
        </Div>
      </Container>
    </Footer>
  );
}

export default FooterMenu;
