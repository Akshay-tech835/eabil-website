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
import { useEffect } from "react"; // Import useEffect for Swiper initialization
import Swiper from "swiper/bundle";
import "swiper/css/bundle";

function KnowledgeCentreSection() {
  // Updated YouTube-style content for EABIL platform
  const videos = [
    {
      id: 1,
      title: "How Aadhaar Verification Works in EABIL",
      description:
        "Learn how our platform uses Aadhaar to verify employees seamlessly.",
      thumbnail: "https://img.youtube.com/vi/NJ7kJbO7pZs/maxresdefault.jpg",
      duration: "3:45",
      embedUrl: "https://www.youtube.com/embed/NJ7kJbO7pZs",
    },
    {
      id: 2,
      title: "Managing Employee Reports Efficiently",
      description:
        "Step-by-step guide to generating and reviewing daily and monthly employee reports.",
      thumbnail: "https://img.youtube.com/vi/TCwEka3fIRk/maxresdefault.jpg",
      duration: "5:12",
      embedUrl: "https://www.youtube.com/embed/TCwEka3fIRk",
    },
    {
      id: 3,
      title: "Subscriptions & Access Control in EABIL",
      description:
        "Understand how to manage subscriptions and control data access.",
      thumbnail: "https://img.youtube.com/vi/qz5R2eLhLPg/maxresdefault.jpg",
      duration: "4:20",
      embedUrl: "https://www.youtube.com/embed/qz5R2eLhLPg",
    },
    {
      id: 4,
      title: "Raising and Managing Employee Tickets",
      description:
        "A complete overview of the issue escalation and ticket resolution workflow.",
      thumbnail: "https://img.youtube.com/vi/LktcUwGEtHo/maxresdefault.jpg",
      duration: "6:00",
      embedUrl: "https://www.youtube.com/embed/LktcUwGEtHo",
    },
    {
      id: 5,
      title: "Performance Analytics for HR Managers",
      description:
        "Learn to evaluate and act on monthly performance trends using EABIL.",
      thumbnail: "https://img.youtube.com/vi/WhHkvyMNW24/maxresdefault.jpg",
      duration: "7:30",
      embedUrl: "https://www.youtube.com/embed/WhHkvyMNW24",
    },
  ];

  // Updated blog articles relevant to the EABIL ecosystem
  const blogs = [
    {
      id: 1,
      title: "Why Aadhaar-Based Verification is a Game-Changer for Employers",
      excerpt:
        "Explore how Aadhaar-linked employee verification helps prevent fraud and speeds up onboarding.",
      date: "May 5, 2025",
      category: "Compliance",
      image:
        "https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 2,
      title: "The Role of Daily Reports in Enhancing Workplace Productivity",
      excerpt:
        "How regular employee reports help managers make timely and data-backed decisions.",
      date: "April 28, 2025",
      category: "Performance",
      image:
        "https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 3,
      title:
        "How EABIL Handles Report Escalations Through the Ticketing System",
      excerpt:
        "A deep dive into how issues with performance reports can be raised and resolved transparently.",
      date: "April 12, 2025",
      category: "Support",
      image:
        "https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&w=800&q=80",
    },
  ];

  // Initialize Swiper when component mounts
  useEffect(() => {
    new Swiper(".video-carousel", {
      slidesPerView: 1,
      spaceBetween: 20,
      // Removed navigation configuration
      breakpoints: {
        640: {
          slidesPerView: 2,
        },
        992: {
          slidesPerView: 3,
        },
      },
    });
  }, []);

  // Function to handle video play in modal
  const playVideo = (embedUrl) => {
    // In a real implementation, you would open a modal with the video
    window.open(embedUrl, "_blank");
  };

  return (
    <Section id="knowledge-centre" className="knowledge-centre py-5 mt-5 pt-5">
      <Container>
        {/* Hero Section */}
        <Row className="align-items-center mb-5 pt-4">
          <Column className="col-lg-6 mb-4 mb-lg-0" dataAos="fade-right">
            <Span className="badge bg-primary bg-opacity-10 text-primary mb-3">
              Employee Insights
            </Span>
            <Heading
              level={1}
              className="display-4 fw-bold text-gradient text-primary"
            >
              Learn, Manage & Grow with EABIL
            </Heading>
            <Paragraph className="lead text-muted">
              Get the most out of EABIL with video guides, platform
              walkthroughs, and compliance insights crafted for HRs and Admins.
            </Paragraph>
            <Div className="d-flex gap-3 mt-4">
              <Anchor
                href="#videos"
                className="btn btn-primary btn-lg rounded-pill px-4 shadow-sm"
              >
                <Icon className="bi bi-play-circle me-2"></Icon>
                <Span>Watch Tutorials</Span>
              </Anchor>
              <Anchor
                href="#blogs"
                className="btn btn-outline-primary btn-lg rounded-pill px-4"
              >
                <Icon className="bi bi-book me-2"></Icon>
                <Span>Read Articles</Span>
              </Anchor>
            </Div>
          </Column>
          <Column className="col-lg-6" dataAos="fade-left">
            <Image
              src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
              className="img-fluid rounded-4 shadow-lg"
              alt="Financial education"
              style={{ height: "400px", objectFit: "cover" }}
            />
          </Column>
        </Row>

        {/* Video Carousel Section */}
        <Div
          id="videos"
          className="mb-5 py-5 bg-light rounded-4"
          dataAos="fade-up"
        >
          <Container>
            <Div className="d-flex justify-content-between align-items-center mb-4">
              <div>
                <Span className="text-uppercase small text-muted">
                  Learn from experts
                </Span>
                <Heading level={2} className="fw-bold mt-2">
                  <Icon className="bi bi-play-circle-fill text-primary me-2"></Icon>
                  Educational Videos
                </Heading>
              </div>
            </Div>

            <Div className="position-relative">
              <Div className="video-carousel swiper-container overflow-hidden">
                <Div className="swiper-wrapper pb-4">
                  {videos.map((video) => (
                    <Div key={video.id} className="swiper-slide">
                      <Div className="card h-100 border-0 shadow-sm overflow-hidden bg-white rounded-4">
                        <Div
                          className="position-relative"
                          style={{ paddingTop: "56.25%", overflow: "hidden" }}
                        >
                          <Image
                            src={video.thumbnail}
                            className="position-absolute top-0 start-0 w-100 h-100"
                            alt={video.title}
                            style={{ objectFit: "cover" }}
                          />
                          <Div className="position-absolute top-0 end-0 m-3 bg-dark bg-opacity-75 text-white px-2 rounded">
                            {video.duration}
                          </Div>
                          <button
                            onClick={() => playVideo(video.embedUrl)}
                            className="position-absolute top-50 start-50 translate-middle btn btn-link p-0 border-0"
                          >
                            <Icon
                              className="bi bi-play-circle-fill text-white"
                              style={{ fontSize: "3rem", opacity: 0.8 }}
                            ></Icon>
                          </button>
                        </Div>
                        <Div className="card-body">
                          <Heading level={5} className="card-title">
                            {video.title}
                          </Heading>
                          <Paragraph className="card-text text-muted">
                            {video.description}
                          </Paragraph>
                        </Div>
                      </Div>
                    </Div>
                  ))}
                </Div>
              </Div>
              {/* Removed the navigation buttons */}
            </Div>
          </Container>
        </Div>

        {/* Blog Section */}
        <Div id="blogs" className="py-5 my-5" dataAos="fade-up">
          <Container>
            <Div className="d-flex justify-content-between align-items-center mb-4">
              <div>
                <Span className="text-uppercase small text-muted">
                  Latest updates
                </Span>
                <Heading level={2} className="fw-bold mt-2">
                  <Icon className="bi bi-newspaper text-primary me-2"></Icon>
                  Financial Articles
                </Heading>
              </div>
            </Div>

            <Row>
              {blogs.map((blog) => (
                <Column
                  key={blog.id}
                  className="col-md-4 mb-4"
                  dataAos="fade-up"
                  dataAosDelay={blog.id * 100}
                >
                  <Div className="card h-100 border-0 shadow-sm overflow-hidden rounded-4">
                    <Div style={{ height: "200px", overflow: "hidden" }}>
                      <Image
                        src={blog.image}
                        className="card-img-top w-100 h-100"
                        alt={blog.title}
                        style={{
                          objectFit: "cover",
                          transition: "transform 0.3s ease",
                        }}
                        onMouseOver={(e) =>
                          (e.currentTarget.style.transform = "scale(1.05)")
                        }
                        onMouseOut={(e) =>
                          (e.currentTarget.style.transform = "scale(1)")
                        }
                      />
                    </Div>
                    <Div className="card-body">
                      <Span className="badge bg-primary bg-opacity-10 text-primary mb-2">
                        {blog.category}
                      </Span>
                      <Heading level={5} className="card-title">
                        {blog.title}
                      </Heading>
                      <Paragraph className="card-text text-muted">
                        {blog.excerpt}
                      </Paragraph>
                    </Div>
                  </Div>
                </Column>
              ))}
            </Row>
          </Container>
        </Div>
      </Container>
    </Section>
  );
}

export default KnowledgeCentreSection;
