import { useTheme } from "../utils/ThemeContext";
import ShowCase from "./ShowCase";
import { products } from "../utils/Details";

const About = () => {
  const { isDarkMode } = useTheme();

  return (
    <section
      id="about"
      className={`w-full pt-20 ${isDarkMode ? "bg-gray-900" : "bg-white"}`}
    >
      <div
        className={`flex flex-col justify-center text-center items-center w-full mx-auto px-5 lg:px-56 mb-10 md:mb-28 ${
          isDarkMode ? "text-white" : "text-black"
        }`}
      >
        <div className="mb-8">
          <h1 className="text-5xl font-bold my-5 ">About me</h1>
          <p className="text-lg md:text-2xl mt-10">
            I started my journey into software development during my academic
            years, driven by curiosity and a passion for building things. What
            began with frontend development gradually evolved into a deeper
            interest in full-stack engineering, where I started building
            scalable, user-focused applications using JavaScript, TypeScript,
            React, Node.js, and modern backend technologies.
          </p>
        </div>
        <div className="mb-8">
          <p className="text-lg md:text-2xl mt-5">
            Over the years, I've worked across different stages of product
            development, from building applications from scratch as a founding
            engineer to developing and scaling production-grade systems.
            Currently, I work as a Software Developer at AbhiBus (ixigo),
            contributing to mobility products, payment integrations, user
            migration, and large-scale booking platforms. I enjoy solving
            real-world engineering challenges, taking ownership of features, and
            turning ideas into reliable products.
          </p>
        </div>
        <div>
          <p className="text-lg md:text-2xl mt-5">
            Beyond coding, I'm passionate about continuously learning new
            technologies, exploring system design, and improving my engineering
            skills. When I'm away from my laptop, I enjoy spending time with
            family and occasionally catching up on gaming.
          </p>
        </div>
      </div>
      <ShowCase products={products} />
    </section>
  );
};

export default About;
