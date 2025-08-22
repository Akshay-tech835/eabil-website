import { useForm } from "react-hook-form";

import Column from "../../ui/Column";
import Container from "../../ui/Container";
import Div from "../../ui/Div";
import Form from "../../ui/Form";
import Heading from "../../ui/Heading";
import Icon from "../../ui/Icon";
import Paragraph from "../../ui/Paragraph";
import Row from "../../ui/Row";
import Section from "../../ui/Section";
import Loading from "../../ui/Loading";
import Button from "../../ui/Button";
import Input from "../../ui/Input";

function ContactSection() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = (data) => {
    console.log("Form Data:", data);
  };

  return (
    <Section id="contact" className="contact">
      <Container className="section-title" data-aos="fade-up">
        <Heading level={2}>Need Help with EABIL?</Heading>
        <Paragraph>
          Reach out for support with company registration, subscriptions,
          employee verification, or performance reports.
        </Paragraph>
      </Container>

      <Container data-aos="fade-up" data-aos-delay="100">
        <Row className="gy-4">
          <Column className="col-lg-6">
            <Row className="gy-4">
              <Column className="col-md-6">
                <Div className="info-item" data-aos="fade" data-aos-delay="200">
                  <Icon className="bi bi-geo-alt" />
                  <Heading level={3}>Address</Heading>
                  <Paragraph>3rd Floor, Antworks Business Hub</Paragraph>
                  <Paragraph>Bangalore, India</Paragraph>
                </Div>
              </Column>

              <Column className="col-md-6">
                <Div className="info-item" data-aos="fade" data-aos-delay="300">
                  <Icon className="bi bi-telephone" />
                  <Heading level={3}>Call Us</Heading>
                  <Paragraph>+91 98765 43210</Paragraph>
                  <Paragraph>+91 91234 56789</Paragraph>
                </Div>
              </Column>

              <Column className="col-md-6">
                <Div className="info-item" data-aos="fade" data-aos-delay="400">
                  <Icon className="bi bi-envelope" />
                  <Heading level={3}>Email Us</Heading>
                  <Paragraph>support@eabil.in</Paragraph>
                  <Paragraph>info@eabil.in</Paragraph>
                </Div>
              </Column>

              <Column className="col-md-6">
                <Div className="info-item" data-aos="fade" data-aos-delay="500">
                  <Icon className="bi bi-clock" />
                  <Heading level={3}>Working Hours</Heading>
                  <Paragraph>Monday - Friday</Paragraph>
                  <Paragraph>10:00 AM - 6:00 PM IST</Paragraph>
                </Div>
              </Column>
            </Row>
          </Column>

          <Column className="col-lg-6">
            <Form
              onSubmit={handleSubmit(onSubmit)}
              className="php-email-form"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              <Row className="gy-4">
                <Column className="col-md-6">
                  <Input
                    type="text"
                    name="name"
                    className={`form-control ${
                      errors.name ? "is-invalid" : ""
                    }`}
                    placeholder="Your Name"
                    {...register("name", { required: "Name is required" })}
                  />
                  {errors.name && (
                    <Paragraph className="error-text text-danger">
                      {errors.name.message}
                    </Paragraph>
                  )}
                </Column>

                <Column className="col-md-6">
                  <Input
                    type="email"
                    className={`form-control ${
                      errors.email ? "is-invalid" : ""
                    }`}
                    name="email"
                    placeholder="Your Email"
                    {...register("email", {
                      required: "Email is required",
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: "Invalid email address",
                      },
                    })}
                  />
                  {errors.email && (
                    <Paragraph className="error-text text-danger">
                      {errors.email.message}
                    </Paragraph>
                  )}
                </Column>

                <Column className="col-12">
                  <Input
                    type="text"
                    className={`form-control ${
                      errors.subject ? "is-invalid" : ""
                    }`}
                    name="subject"
                    placeholder="Subject"
                    {...register("subject", {
                      required: "Subject is required",
                    })}
                  />
                  {errors.subject && (
                    <Paragraph className="error-text text-danger">
                      {errors.subject.message}
                    </Paragraph>
                  )}
                </Column>

                <Column className="col-12">
                  <textarea
                    className={`form-control ${
                      errors.message ? "is-invalid" : ""
                    }`}
                    name="message"
                    rows="6"
                    placeholder="Message"
                    {...register("message", {
                      required: "Message is required",
                    })}
                  ></textarea>
                  {errors.message && (
                    <Paragraph className="error-text text-danger">
                      {errors.message.message}
                    </Paragraph>
                  )}
                </Column>

                <Column className="col-12 text-center">
                  {isSubmitting && (
                    <Loading className="loading">Loading</Loading>
                  )}
                  <Div className="error-message"></Div>
                  <Div className="sent-message">
                    Your message has been sent. Thank you!
                  </Div>

                  <Button type="submit" disabled={isSubmitting}>
                    Send Message
                  </Button>
                </Column>
              </Row>
            </Form>
          </Column>
        </Row>
      </Container>
    </Section>
  );
}

export default ContactSection;
