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
import { useEffect } from "react";

function BlogSinglePage() {
  const blog = {
    id: 1,
    title:
      "Introducing EABIL: A Smarter Way to Manage Employee Reports & Subscriptions",
    content: `
      <p>Managing employee performance, verification, and report tracking can become overwhelming as a company grows. That’s where <strong>EABIL</strong> steps in — a streamlined platform designed for Indian businesses to centralize employee onboarding, Aadhaar-based verification, performance tracking, and subscription-based access to reports.</p>
      
      <h3>What Is EABIL?</h3>
      <p>EABIL is a unified employee performance and verification platform that empowers companies to:</p>
      <ul>
        <li>Register companies and get validated by admins</li>
        <li>Assign and manage company subscriptions</li>
        <li>Add employees via Aadhaar verification</li>
        <li>Appoint reporters to monitor employee activity</li>
        <li>Generate and view daily/monthly performance reports</li>
        <li>Raise tickets on report discrepancies</li>
      </ul>

      <h3>Why It Matters</h3>
      <p>In high-volume or regulated industries, accurate employee performance tracking is vital. EABIL’s structured reporting system not only promotes accountability but also streamlines access to verified employee data when it matters most — especially during audits or compliance reviews.</p>

      <h3>Core Features</h3>
      <ul>
        <li><strong>Subscription Management:</strong> Only subscribed companies can download reports.</li>
        <li><strong>Role-Based Access:</strong> Admins, reporters, and employees have tailored access and workflows.</li>
        <li><strong>Automated Aadhaar Checks:</strong> Ensure employee legitimacy during onboarding.</li>
        <li><strong>Ticketing System:</strong> Raise and resolve discrepancies in performance data.</li>
      </ul>

      <h3>Designed for Simplicity & Scale</h3>
      <p>Built using React and Vite for a modern, responsive interface, and backed by secure backend technologies, EABIL adapts to companies of any size. Whether you're managing 5 or 5,000 employees, you get real-time visibility and control.</p>

      <p>Ready to transform the way your company tracks performance? Start with EABIL today.</p>
    `,
    date: "May 28, 2025",
    category: "Product Launch",
    image:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
    author: {
      name: "EABIL Editorial Team",
      avatar: "https://randomuser.me/api/portraits/men/12.jpg",
      bio: "We share the latest insights and product updates from the EABIL team, empowering businesses to streamline employee performance management.",
    },
    readTime: "6 min read",
  };

  const latestPosts = [
    {
      id: 2,
      title: "How Reporters Help Streamline Employee Tracking in EABIL",
      date: "May 20, 2025",
      category: "Guides",
      image:
        "https://images.unsplash.com/photo-1568667256549-094345857637?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
    },
    {
      id: 3,
      title: "Why Aadhaar Verification Matters in Workforce Management",
      date: "May 12, 2025",
      category: "Compliance",
      image:
        "https://images.unsplash.com/photo-1568667256549-094345857637?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
    },
    {
      id: 4,
      title: "Building Daily Reports That Actually Drive Decisions",
      date: "April 30, 2025",
      category: "Performance",
      image:
        "https://images.unsplash.com/photo-1568667256549-094345857637?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
    },
  ];

  const tags = [
    "EABIL",
    "Employee Management",
    "Performance Tracking",
    "Aadhaar Verification",
    "Subscription",
    "Compliance",
  ];

  return (
    <Section id="about" className="about">
      <br />
      <Container className="pt-4">
        {/* Breadcrumb */}
        <Div className="mb-4">
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb">
              <li className="breadcrumb-item">
                <Anchor href="/" className="text-decoration-none">
                  Home
                </Anchor>
              </li>
              <li className="breadcrumb-item">
                <Anchor href="/blog" className="text-decoration-none">
                  Blog
                </Anchor>
              </li>
              <li className="breadcrumb-item active" aria-current="page">
                {blog.title}
              </li>
            </ol>
          </nav>
        </Div>

        <Row>
          {/* Main Content Column */}
          <Column className="col-lg-8 mb-5 mb-lg-0">
            <Div className="card border-0 shadow-sm rounded-4 overflow-hidden">
              {/* Featured Image */}
              <Image
                src={blog.image}
                className="card-img-top"
                alt={blog.title}
                style={{ height: "400px", objectFit: "cover" }}
              />

              {/* Blog Content */}
              <Div className="card-body p-4 p-md-5">
                <Span className="badge bg-primary bg-opacity-10 text-primary mb-3">
                  {blog.category}
                </Span>
                <Heading level={1} className="display-5 fw-bold mb-3">
                  {blog.title}
                </Heading>

                {/* Meta Info */}
                <Div className="d-flex align-items-center mb-4">
                  <Image
                    src={blog.author.avatar}
                    className="rounded-circle me-2"
                    width="40"
                    height="40"
                    alt={blog.author.name}
                  />
                  <Div>
                    <Paragraph className="mb-0 fw-medium">
                      {blog.author.name}
                    </Paragraph>
                    <Div className="d-flex text-muted small">
                      <Span>{blog.date}</Span>
                      <Span className="mx-2">•</Span>
                      <Span>{blog.readTime}</Span>
                    </Div>
                  </Div>
                </Div>

                {/* Blog Content */}
                <Div
                  className="blog-content"
                  dangerouslySetInnerHTML={{ __html: blog.content }}
                  style={{ lineHeight: "1.8" }}
                />

                {/* Tags */}
                <Div className="mt-5 pt-4 border-top">
                  <Div className="d-flex flex-wrap gap-2">
                    {tags.slice(0, 4).map((tag) => (
                      <Anchor
                        key={tag}
                        href="#"
                        className="btn btn-sm btn-outline-secondary rounded-pill px-3"
                      >
                        {tag}
                      </Anchor>
                    ))}
                  </Div>
                </Div>

                {/* Author Bio */}
                <Div className="mt-5 p-4 bg-light rounded-4">
                  <Row className="align-items-center">
                    <Column className="col-auto">
                      <Image
                        src={blog.author.avatar}
                        className="rounded-circle"
                        width="80"
                        height="80"
                        alt={blog.author.name}
                      />
                    </Column>
                    <Column>
                      <Heading level={5} className="mb-1">
                        About {blog.author.name}
                      </Heading>
                      <Paragraph className="text-muted mb-2">
                        {blog.author.bio}
                      </Paragraph>
                      <Div className="d-flex gap-3">
                        <Anchor href="#" className="text-dark">
                          <Icon className="bi bi-twitter"></Icon>
                        </Anchor>
                        <Anchor href="#" className="text-dark">
                          <Icon className="bi bi-linkedin"></Icon>
                        </Anchor>
                        <Anchor href="#" className="text-dark">
                          <Icon className="bi bi-globe"></Icon>
                        </Anchor>
                      </Div>
                    </Column>
                  </Row>
                </Div>
              </Div>
            </Div>

            {/* Comments Section (placeholder) */}
            <Div className="mt-5 card border-0 shadow-sm rounded-4 p-4 p-md-5">
              <Heading level={3} className="mb-4">
                Comments (3)
              </Heading>

              {/* Comment List */}
              <Div className="mb-4">
                {/* Comment 1 */}
                <Div className="d-flex mb-4">
                  <Image
                    src="https://randomuser.me/api/portraits/men/32.jpg"
                    className="rounded-circle me-3"
                    width="50"
                    height="50"
                    alt="User"
                  />
                  <Div>
                    <Div className="d-flex justify-content-between mb-2">
                      <Heading level={6} className="mb-0">
                        Michael Thompson
                      </Heading>
                      <Span className="text-muted small">2 days ago</Span>
                    </Div>
                    <Paragraph className="mb-2">
                      These tips helped me boost my score by 40 points in just 3
                      weeks! The credit utilization advice was especially
                      helpful.
                    </Paragraph>
                    <Anchor href="#" className="text-decoration-none small">
                      <Icon className="bi bi-reply me-1"></Icon> Reply
                    </Anchor>
                  </Div>
                </Div>

                {/* Comment 2 */}
                <Div className="d-flex mb-4 ps-5">
                  <Image
                    src="https://randomuser.me/api/portraits/women/65.jpg"
                    className="rounded-circle me-3"
                    width="50"
                    height="50"
                    alt="User"
                  />
                  <Div>
                    <Div className="d-flex justify-content-between mb-2">
                      <Heading level={6} className="mb-0">
                        Jessica Williams
                      </Heading>
                      <Span className="text-muted small">1 week ago</Span>
                    </Div>
                    <Paragraph className="mb-2">
                      I had no idea about credit builder loans. Just applied for
                      one at my local credit union. Thanks for the tip!
                    </Paragraph>
                    <Anchor href="#" className="text-decoration-none small">
                      <Icon className="bi bi-reply me-1"></Icon> Reply
                    </Anchor>
                  </Div>
                </Div>

                {/* Comment 3 */}
                <Div className="d-flex">
                  <Image
                    src="https://randomuser.me/api/portraits/men/75.jpg"
                    className="rounded-circle me-3"
                    width="50"
                    height="50"
                    alt="User"
                  />
                  <Div>
                    <Div className="d-flex justify-content-between mb-2">
                      <Heading level={6} className="mb-0">
                        David Rodriguez
                      </Heading>
                      <Span className="text-muted small">2 weeks ago</Span>
                    </Div>
                    <Paragraph className="mb-2">
                      Great article. Would love to see a follow-up on
                      maintaining good credit habits long-term.
                    </Paragraph>
                    <Anchor href="#" className="text-decoration-none small">
                      <Icon className="bi bi-reply me-1"></Icon> Reply
                    </Anchor>
                  </Div>
                </Div>
              </Div>

              {/* Comment Form */}
              <Div className="mt-4">
                <Heading level={4} className="mb-3">
                  Leave a Comment
                </Heading>
                <form>
                  <Div className="mb-3">
                    <textarea
                      className="form-control"
                      rows="4"
                      placeholder="Write your comment here..."
                    ></textarea>
                  </Div>
                  <Div className="row g-3">
                    <Column className="col-md-6">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Name"
                      />
                    </Column>
                    <Column className="col-md-6">
                      <input
                        type="email"
                        className="form-control"
                        placeholder="Email"
                      />
                    </Column>
                  </Div>
                  <button type="submit" className="btn btn-primary mt-3 px-4">
                    Post Comment
                  </button>
                </form>
              </Div>
            </Div>
          </Column>

          {/* Sidebar Column */}
          <Column className="col-lg-4">
            {/* Search Widget */}
            <Div className="card border-0 shadow-sm rounded-4 mb-4">
              <Div className="card-body p-4">
                <Heading level={5} className="mb-3">
                  Search
                </Heading>
                <Div className="input-group">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Search articles..."
                  />
                  <button className="btn btn-primary" type="button">
                    <Icon className="bi bi-search"></Icon>
                  </button>
                </Div>
              </Div>
            </Div>

            {/* Latest Posts Widget */}
            <Div className="card border-0 shadow-sm rounded-4 mb-4">
              <Div className="card-body p-4">
                <Heading level={5} className="mb-3">
                  Latest Posts
                </Heading>
                <Div className="list-group list-group-flush">
                  {latestPosts.map((post) => (
                    <Anchor
                      key={post.id}
                      href={`/blog/${post.id}`}
                      className="list-group-item list-group-item-action border-0 px-0 py-3"
                    >
                      <Row className="align-items-center gx-3">
                        <Column className="col-4">
                          <Image
                            src={post.image}
                            className="rounded-3"
                            alt={post.title}
                            style={{
                              width: "100%",
                              height: "60px",
                              objectFit: "cover",
                            }}
                          />
                        </Column>
                        <Column className="col-8">
                          <Heading level={6} className="mb-1">
                            {post.title}
                          </Heading>
                          <Span className="small text-muted">{post.date}</Span>
                        </Column>
                      </Row>
                    </Anchor>
                  ))}
                </Div>
              </Div>
            </Div>

            {/* Categories Widget */}
            <Div className="card border-0 shadow-sm rounded-4 mb-4">
              <Div className="card-body p-4">
                <Heading level={5} className="mb-3">
                  Categories
                </Heading>
                <Div className="list-group list-group-flush">
                  <Anchor
                    href="#"
                    className="list-group-item list-group-item-action border-0 px-0 py-2 d-flex justify-content-between align-items-center"
                  >
                    <Span>Credit Tips</Span>
                    <Span className="badge bg-primary bg-opacity-10 text-primary rounded-pill">
                      12
                    </Span>
                  </Anchor>
                  <Anchor
                    href="#"
                    className="list-group-item list-group-item-action border-0 px-0 py-2 d-flex justify-content-between align-items-center"
                  >
                    <Span>Loans</Span>
                    <Span className="badge bg-primary bg-opacity-10 text-primary rounded-pill">
                      8
                    </Span>
                  </Anchor>
                  <Anchor
                    href="#"
                    className="list-group-item list-group-item-action border-0 px-0 py-2 d-flex justify-content-between align-items-center"
                  >
                    <Span>Debt Management</Span>
                    <Span className="badge bg-primary bg-opacity-10 text-primary rounded-pill">
                      5
                    </Span>
                  </Anchor>
                  <Anchor
                    href="#"
                    className="list-group-item list-group-item-action border-0 px-0 py-2 d-flex justify-content-between align-items-center"
                  >
                    <Span>Investing</Span>
                    <Span className="badge bg-primary bg-opacity-10 text-primary rounded-pill">
                      7
                    </Span>
                  </Anchor>
                  <Anchor
                    href="#"
                    className="list-group-item list-group-item-action border-0 px-0 py-2 d-flex justify-content-between align-items-center"
                  >
                    <Span>Budgeting</Span>
                    <Span className="badge bg-primary bg-opacity-10 text-primary rounded-pill">
                      9
                    </Span>
                  </Anchor>
                </Div>
              </Div>
            </Div>

            {/* Tags Widget */}
            <Div className="card border-0 shadow-sm rounded-4">
              <Div className="card-body p-4">
                <Heading level={5} className="mb-3">
                  Popular Tags
                </Heading>
                <Div className="d-flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <Anchor
                      key={tag}
                      href="#"
                      className="btn btn-sm btn-outline-secondary rounded-pill px-3"
                    >
                      {tag}
                    </Anchor>
                  ))}
                </Div>
              </Div>
            </Div>
          </Column>
        </Row>
      </Container>
    </Section>
  );
}

export default BlogSinglePage;
