// Footer.js
import React from "react";

const Footer = () => {
  return (
    <footer
      style={{
        backgroundColor: "#1a1a1a",
        color: "#fff",
        padding: "20px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        bottom: 0,
        position: "relative",
      }}
    >
      {/* Upper Section */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          width: "80%",
          marginBottom: "20px",
          flexWrap: "wrap",
        }}
      >
        {/* Social Media Links */}
        <div>
          <h4>
            <b>FOLLOW US</b>
          </h4>
          <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
            <a href="#" style={{ color: "#fff", textDecoration: "none" }}>
              YouTube
            </a>
            <a href="#" style={{ color: "#fff", textDecoration: "none" }}>
              Instagram
            </a>
            <a
              href="https://www.linkedin.com/company/bugbox-robotics/?originalSubdomain=au"
              style={{ color: "#fff", textDecoration: "none" }}
            >
              LinkedIn
            </a>
          </div>
        </div>

        {/* About Section */}
        <div>
          <h4>
            <b>ABOUT US</b>
          </h4>
          <div style={{ marginTop: "10px" }}>
            <a href="#" style={{ color: "#fff", textDecoration: "none" }}>
              About Bugbox
            </a>
            <br />
            <a href="#" style={{ color: "#fff", textDecoration: "none" }}>
              FAQ
            </a>
            <br />
            <a href="#" style={{ color: "#fff", textDecoration: "none" }}>
              Contact Us
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div
        style={{
          borderTop: "1px solid #444",
          paddingTop: "10px",
          display: "flex",
          justifyContent: "space-between",
          width: "80%",
          fontSize: "14px",
          flexWrap: "wrap",
        }}
      >
        <div>
          © Made with ❤️ from RedBack Operations - Team Bugbox. All Rights
          Reserved.
        </div>
        <div>
          <a href="#" style={{ color: "#fff", textDecoration: "none" }}>
            Terms & Conditions
          </a>{" "}
          |{" "}
          <a href="#" style={{ color: "#fff", textDecoration: "none" }}>
            Privacy Policy
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
