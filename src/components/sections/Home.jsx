import { RevealOnScroll } from "../RevealOnScroll";
import { FaGithub, FaFacebook } from "react-icons/fa";
import { SiGmail } from "react-icons/si";
import Avatar3D from "../Avatar3D";

export const Home = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative "
    >
      <RevealOnScroll>
        <div className="relative flex flex-col md:flex-row items-center justify-space-evenly w-full max-w-6xl mx-auto px-4 z-10">
          <div className="block md:hidden mt-20 w-full flex justify-center">
            <div className="rounded-full overflow-hidden border-4 border-blue-500 shadow-lg w-32 h-32">
              <img
                src="/Portfolio_CV/images/avt.jpg"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="flex-1 flex flex-col md:flex-row md:justify-start justify-center items-start z-30 min-w-screen">
            <div className="bg-black/500 rounded-xl p-8 max-w-2xl w-full">
              <h1 className="whitespace-nowrap text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
                Hi, I'm Minh Truong
              </h1>
              <p className="text-gray-400 text-lg mb-8 max-w-lg">
                A recent IT graduate passionate about web development and IT
                support, with a strong foundation from academic projects like
                building an e-commerce website, an IoT-based automatic watering
                system, a personal portfolio, and more. I’m eager to learn and
                grow my skills in real-world settings. Check out my projects to
                learn more!
              </p>
              <div className="flex space-x-5 mb-8">
                <a
                  href="https://github.com/minhtruongggg"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-2xl text-gray-400 hover:text-blue-500 transition"
                >
                  <FaGithub />
                </a>
                <a
                  href="mailto:mtruong10303@gmail.com"
                  className="text-2xl text-gray-400 hover:text-red-500 transition"
                >
                  <SiGmail />
                </a>
                <a
                  href="https://facebook.com/minh.truong.599128"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-2xl text-gray-400 hover:text-blue-500 transition"
                >
                  <FaFacebook />
                </a>
              </div>
              <div className="flex space-x-4">
                <a
                  href="#projects"
                  className="bg-blue-500 text-white py-3 px-6 rounded font-medium transition relative overflow-hidden hover:-translate-y-0.5 hover:shadow-[0_0_15px_rgba(59,130,246,0.4)]"
                >
                  View Projects
                </a>
                <a
                  href="#contact"
                  className="border border-blue-500/50 text-blue-500 py-3 px-6 rounded font-medium transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_0_15px_rgba(59,130,246,0.2)] hover:bg-blue-500/10"
                >
                  Contact Me
                </a>
              </div>
            </div>
          </div>
        </div>
      </RevealOnScroll>
      <div className="absolute inset-0 hidden md:flex justify-end items-center z-0 pointer-events-none min-w-screen">
        <Avatar3D />
      </div>
    </section>
  );
};
