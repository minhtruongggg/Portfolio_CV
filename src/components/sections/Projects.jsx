import { RevealOnScroll } from "../RevealOnScroll";

export const Projects = () => {
    const projects = [
        {
            id: 1,
            title: "Shopping Online Web",
            description: "An e-commerce website equipped with all essential features for managing and selling products.",
            technologies: ["PHP", "SQL"],
            github: "https://github.com/minhtruongggg/shopping-online-web",
            document: "/Portfolio_CV/documents/webshoponline.pdf" 
        },
        {
            id: 2,
            title: "IoT Smart Irrigation System",
            description: "The project is an automated irrigation system that uses soil moisture sensors and can be remotely controlled through a web application.",
            technologies: ["PHP", "SQL", "Blynk IoT"],
            github: "https://github.com/minhtruongggg/TUOITIEUTUDONG_IOT",
            document: "/Portfolio_CV/documents/BAOCAO_IOT.pdf"
        }
    ];

    return (
        <section id="projects"
                className="min-h-screen flex items-center justify-center py-20"
        >
            <RevealOnScroll>
                <div className="max-w-5xl mx-auto px-4">
                    <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center">
                        Featured Projects
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {projects.map((project) => (
                            <div 
                                key={project.id}
                                className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition"
                            >
                                <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                                <p className="text-gray-400 mb-4">
                                    {project.description}
                                </p>
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {project.technologies.map((tech, key) => (
                                        <span 
                                            key={key}
                                            className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition-all"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                                <div className="flex gap-4 mt-4">
                                    <a 
                                        href={project.github} 
                                        target="_blank"
                                        className="text-blue-400 hover:text-blue-300 transition"
                                    >
                                        View Source →
                                    </a>

                                    <a 
                                        href={project.document} 
                                        target="_blank"
                                        className="text-blue-400 hover:text-green-300 transition"
                                    >
                                        View Word File →
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </RevealOnScroll>
        </section>
    );
};