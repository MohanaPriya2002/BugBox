import * as React from "react";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import "./Accordian.css";

export default function AccordionUsage() {
  // Function to handle mouse hover
  const handleMouse = (id) => {
    document.getElementById(id).style.backgroundColor = "orange";
  };
  const handleMouseLeave = (id) => {
    document.getElementById(id).style.backgroundColor = "white";
  };

  return (
    <div
      className="my-7 mx-8"
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <div style={{ textAlign: "left" }}>
        {/* Ensure unique IDs for each Accordion */}
        <Accordion
          id="ac1"
          onMouseEnter={() => handleMouse("ac1")}
          onMouseLeave={() => handleMouseLeave("ac1")}
        >
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls="panel1-content"
            id="panel1-header"
          >
            <p className="Question">
              How is Bugbox better than other robotics learning kits?
            </p>
          </AccordionSummary>
          <AccordionDetails>
            Our products and services have come about from working closely with
            teachers and students in the classroom to truly understand their
            goals. We love being the newcomer, helping teachers bring emerging
            technology into their classroom with curriculum-aligned lesson
            plans, 3D-printed robots and incursions that enables student pairs
            to get close and interact with technology unlike with our more
            expensive competitors.
          </AccordionDetails>
        </Accordion>

        <Accordion
          id="ac2"
          onMouseEnter={() => handleMouse("ac2")}
          onMouseLeave={() => handleMouseLeave("ac2")}
        >
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls="panel2-content"
            id="panel2-header"
          >
            <p className="Question">
              How steep is the learning curve for teachers?
            </p>
          </AccordionSummary>
          <AccordionDetails>
            We understand your time pressure! As such we provide a 30min
            onboarding call with every robotic kit purchased to get you familiar
            with the Bugbox technology. We also include 2 curriculum-align
            lessons so you can get going asap. In case you have questions, we're
            an Australian company so send us an email or give us a call.
          </AccordionDetails>
        </Accordion>

        <Accordion
          id="ac3"
          onMouseEnter={() => handleMouse("ac3")}
          onMouseLeave={() => handleMouseLeave("ac3")}
        >
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls="panel3-content"
            id="panel3-header"
          >
            <p className="Question">
              What do the students get from the Bugbox activities?
            </p>
          </AccordionSummary>
          <AccordionDetails>
            We want to bring decades of global engineering experience to help
            you inspire your students about possible careers of the future. We
            do this with application-based lessons, where students are empowered
            to use their creativity to solve real-world problems. Along the way,
            they also develop their communications skills, resilience and gain
            an understand for the cross-discipline nature of technology. It's
            not only for the smart kids who are good at maths!
          </AccordionDetails>
        </Accordion>

        <Accordion
          id="ac4"
          onMouseEnter={() => handleMouse("ac4")}
          onMouseLeave={() => handleMouseLeave("ac4")}
        >
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls="panel4-content"
            id="panel4-header"
          >
            <p className="Question">
              Can Bugbox help teachers with lesson planning?
            </p>
          </AccordionSummary>
          <AccordionDetails>
            Yes! We have curriculum-aligned lesson plans on our Learn page and
            are publishing more. Check back often to see new lessons. Let us
            know if you have an idea for a lesson.
          </AccordionDetails>
        </Accordion>
        <Accordion
          id="ac5"
          onMouseEnter={() => handleMouse("ac5")}
          onMouseLeave={() => handleMouseLeave("ac5")}
        >
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls="panel4-content"
            id="panel4-header"
          >
            <p className="Question">What hardware/software requirements?</p>
          </AccordionSummary>
          <AccordionDetails>
            All you need is a chromebook with internet connection and a spare
            USB-A port. No need for time consuming set up!
          </AccordionDetails>
        </Accordion>
      </div>
    </div>
  );
}
