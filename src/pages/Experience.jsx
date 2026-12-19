import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";
import "react-vertical-timeline-component/style.min.css";
import { HiBuildingOffice2 } from "react-icons/hi2";
import { useTheme } from "../utils/ThemeContext";
import { FaBriefcase, FaChalkboardTeacher, FaGlobe } from "react-icons/fa";
import { IoPersonSharp } from "react-icons/io5";
import { LuConstruction } from "react-icons/lu";
import { MdCastForEducation } from "react-icons/md";
import { FaBus } from "react-icons/fa";

export const experienceList = [
  {
    id: 1,
    title: "Frontend Developer",
    company: "Codelinear",
    employmentType: "Internship",
    location: "Remote",
    startDate: "Jan 2023",
    endDate: "Mar 2023",
    description:
      "Designed responsive and intuitive web interfaces using HTML, CSS, JavaScript, and React. Collaborated with designers and developers to optimize performance and accessibility.",
    icon: FaBriefcase,
  },
  {
    id: 2,
    title: "Teaching Assistant",
    company: "Coding Ninjas",
    employmentType: "Internship",
    location: "Remote",
    startDate: "Mar 2023",
    endDate: "Jul 2023",
    description:
      "As a teaching assistant in data structures and algorithms (DSA) for C++, I mentored over 120 students and resolved 350+ doubts with an average rating of 4.9.",
    icon: FaChalkboardTeacher,
  },
  {
    id: 3,
    title: "Software Developer",
    company: "Sun E-Learning",
    employmentType: "Internship",
    location: "Remote",
    startDate: "Jan 2024",
    endDate: "Feb 2024",
    description:
      "Worked on developing educational software solutions to enhance the learning experience of students. Collaborated with a cross-functional team to design and implement features.",
    icon: MdCastForEducation,
  },
  {
    id: 4,
    title: "Founding SDE Full Stack Developer",
    company: "Textr AI",
    employmentType: "Internship",
    location: "Remote",
    startDate: "Feb 2024",
    endDate: "Jun 2024",
    description:
      "As a pivotal member of the Textr AI team, I specialize in refining both backend algorithms and frontend interfaces. My role involves improving user interfaces and crafting intuitive experiences for SEO optimization.",
    icon: FaGlobe,
  },
  {
    id: 5,
    title: "Founding Software Developer",
    company: "Airia",
    employmentType: "Full-Time",
    location: "Remote",
    startDate: "Jul 2024",
    endDate: "Jun 2025",
    description:
      "Spearheaded developing front-end interfaces for three different applications using JavaScript, Go, and Python, ensuring seamless integration with back-end services and enhancing user engagement by 20% through improved interactivity and deploying the applications on Docker and AWS.",
    icon: IoPersonSharp,
  },
  {
    id: 6,
    title: "Product Developer",
    company: "Inncircles",
    employmentType: "Full-Time",
    location: "Onsite - HYD",
    startDate: "Jun 2025",
    endDate: "Jul 2026",
    description:
      "At Inncircles, I work as a Product Developer, building scalable features across web and mobile. I implemented real-time alerting with AWS CloudWatch and Slack, reducing issue response time by 60%, and enhanced the lead lifecycle with post-engagement tracking and smart filtering. I also upgraded the payment module to support multi-transaction flows and optimized queries on 800K+ records, achieving 3x faster performance, while improving authentication with secure multi-session support across platforms.",
    icon: LuConstruction,
  },
  {
    id: 7,
    title: "Software Developer - II",
    company: "AbhiBus (ixigo)",
    employmentType: "Full-Time",
    location: "Onsite - HYD",
    startDate: "July 2025",
    endDate: "Present",
    description:
      "At AbhiBus (ixigo), I work on building and scaling production-grade mobility solutions. I contributed to the ONDC intercity bus booking platform, taking the application live and enabling it to handle 5K–6K daily bookings. I also worked on migrating users from the parent AbhiBus platform, integrated the in-house PSDK payment system to streamline payment processing, and contributed to an internal agent booking portal designed to simplify and optimize bus reservations for travel agents.",
    icon: FaBus,
  },
];

const Experience = () => {
  const { isDarkMode } = useTheme();

  return (
    <div
      className={`pt-10 md:pt-20 px-3 ${
        isDarkMode ? "bg-gray-900 text-white" : "bg-white text-white"
      }`}
      id="experience"
    >
      <h1
        className={`mb-16 text-center text-5xl font-semibold ${
          isDarkMode ? "text-white" : "text-black"
        }`}
      >
        My Experience
      </h1>

      <VerticalTimeline>
        <style>
          {`
            .vertical-timeline::before {
              background-color: ${isDarkMode ? "gray" : "#f3f4f6"};
            }
          `}
        </style>

        {[...experienceList].reverse().map((experience) => {
          const Icon = experience.icon;

          return (
            <VerticalTimelineElement
              key={experience.id}
              className="vertical-timeline-element--work"
              contentStyle={{
                background: isDarkMode
                  ? "rgba(255, 255, 255, 0.05)"
                  : "#f3f4f6",
                border: isDarkMode
                  ? "1px solid rgba(255, 255, 255, 0.05)"
                  : "1px solid rgba(0, 0, 0, 0.05)",
                color: isDarkMode ? "#fff" : "#000",
                fontWeight: "bold",
              }}
              date={`${experience.startDate} - ${experience.endDate}`}
              contentArrowStyle={{
                borderRight: "20px solid rgb(226 232 240)",
              }}
              iconStyle={{
                background: "#fff",
                color: "#000",
              }}
              icon={<Icon />}
            >
              <h3 className="vertical-timeline-element-title text-xl">
                {experience.title}
              </h3>

              <div className="flex items-center">
                <HiBuildingOffice2 className="mr-2 text-slate-500" />

                <h4 className="vertical-timeline-element-subtitle font-semibold">
                  {experience.company} · {experience.employmentType} (
                  {experience.location})
                </h4>
              </div>

              <p>{experience.description}</p>
            </VerticalTimelineElement>
          );
        })}
      </VerticalTimeline>
    </div>
  );
};

export default Experience;
