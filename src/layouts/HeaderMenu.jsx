import { useState, useEffect } from "react";
import Anchor from "../ui/Anchor";
import Break from "../ui/Break";
import ContainerFluid from "../ui/ContainerFluid";
import Header from "../ui/Header";
import Heading from "../ui/Heading";
import Icon from "../ui/Icon";
import Image from "../ui/Image";
import ListItem from "../ui/ListItem";
import Navbar from "../ui/Navbar";
import Span from "../ui/Span";
import UnorderedList from "../ui/UnorderedList";
import { Link, useLocation } from "react-router-dom";

function HeaderMenu() {
  const [mobileNavActive, setMobileNavActive] = useState(false);
  const [loginDropdownActive, setLoginDropdownActive] = useState(false);
  const [activeTab, setActiveTab] = useState("home");
  const location = useLocation();
  const baseUrl = import.meta.env.VITE_BASE_URL;
  console.log("Base URL : ", baseUrl);

  useEffect(() => {
    // Update active tab based on current route
    const path = location.pathname;
    const hash = location.hash;

    if (path === "/knowledgeCentre") {
      setActiveTab("knowledgeCentre");
    } else if (hash === "#about") {
      setActiveTab("about");
    } else if (hash === "#services") {
      setActiveTab("services");
    } else if (hash === "#contact") {
      setActiveTab("contact");
    } else if (hash === "#hero" || path === "/") {
      setActiveTab("home");
    }
  }, [location]);

  const toggleMobileNav = () => {
    setMobileNavActive(!mobileNavActive);
    if (loginDropdownActive) {
      setLoginDropdownActive(false);
    }
  };

  const toggleLoginDropdown = (e) => {
    e.preventDefault();
    setLoginDropdownActive(!loginDropdownActive);
  };

  const closeAllMenus = () => {
    setMobileNavActive(false);
    setLoginDropdownActive(false);
  };

  const handleTabClick = (tabName) => {
    setActiveTab(tabName);
    closeAllMenus();
  };
  const redirectToCompanyLogin = () => {
    window.open(`${import.meta.env.VITE_BASE_URL}/companyLogin`, "_blank");
  };
  const redirectToEmployeeLogin = () => {
    window.open(`${import.meta.env.VITE_BASE_URL}/`, "_blank");
  };

  return (
    <Header
      id="header"
      className={`d-flex align-items-center fixed-top ${
        mobileNavActive ? "mobile-nav-active" : ""
      }`}
    >
      <ContainerFluid className="container-xl position-relative d-flex align-items-center">
        <Anchor
          href="index.html"
          className="logo d-flex align-items-center me-auto"
          onClick={() => handleTabClick("home")}
        >
          <img src="/eabil-logo.png" alt="EBIL Logo" className="sitename" height={68} />
        </Anchor>

        <Navbar
          className={`navmenu ${mobileNavActive ? "mobile-nav-active" : ""}`}
        >
          <UnorderedList>
            <ListItem>
              <Anchor
                href="/#hero"
                className={activeTab === "home" ? "active" : ""}
                onClick={() => handleTabClick("home")}
              >
                Home
                <Break />
              </Anchor>
            </ListItem>
            <ListItem>
              <Anchor
                href="/#about"
                className={activeTab === "about" ? "active" : ""}
                onClick={() => handleTabClick("about")}
              >
                About
              </Anchor>
            </ListItem>
            <ListItem>
              <Anchor
                href="/#services"
                className={activeTab === "services" ? "active" : ""}
                onClick={() => handleTabClick("services")}
              >
                Products & Services
              </Anchor>
            </ListItem>
            <ListItem>
              <Anchor
                href="/knowledgeCentre"
                className={activeTab === "knowledgeCentre" ? "active" : ""}
                onClick={() => handleTabClick("knowledgeCentre")}
              >
                Knowledge Center
              </Anchor>
            </ListItem>
            <ListItem
              className={`dropdown ${loginDropdownActive ? "active" : ""}`}
            >
              <Anchor href="#" onClick={toggleLoginDropdown}>
                <Span>Login</Span>{" "}
                <Icon
                  className={`bi ${
                    loginDropdownActive ? "bi-chevron-up" : "bi-chevron-down"
                  }`}
                ></Icon>
              </Anchor>
              <UnorderedList
                className={`dropdown-menu ${
                  loginDropdownActive ? "dropdown-active" : ""
                }`}
              >
                <ListItem>
                  <Anchor
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      closeAllMenus();
                      redirectToEmployeeLogin();
                    }}
                  >
                    Employee Login
                  </Anchor>
                </ListItem>
                <ListItem>
                  <Anchor
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      closeAllMenus();
                      redirectToCompanyLogin();
                    }}
                  >
                    Company Login
                  </Anchor>
                </ListItem>
              </UnorderedList>
            </ListItem>
            <ListItem>
              <Anchor
                href="/#contact"
                className={activeTab === "contact" ? "active" : ""}
                onClick={() => handleTabClick("contact")}
              >
                Support
              </Anchor>
            </ListItem>
          </UnorderedList>
          <Icon
            className={`mobile-nav-toggle d-xl-none bi ${
              mobileNavActive ? "bi-x" : "bi-list"
            }`}
            onClick={toggleMobileNav}
          ></Icon>
        </Navbar>
      </ContainerFluid>
    </Header>
  );
}

export default HeaderMenu;
