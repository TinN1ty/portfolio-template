import {
    motion,
    MotionValue,
    useScroll,
    useSpring,
    useTransform,
} from "framer-motion"
import { useRef } from "react"
import ProjectCard from "@/components/ProjectCard"
import AnimatedText from "@/components/AnimatedText"

interface Project {
  title: string;
  description: string;
  technologies: string[];
  gradient: string;
  url?: string;
  github?: string;
  featured?: boolean;
  image?: string;
}

interface ProjectsSectionProps {
  projects: Project[];
  onViewProject: (project: Project, index: number) => void;
  y1: MotionValue<number>;
  y2: MotionValue<number>;
}

function ProjectItem({ project, index }: { project: Project; index: number }) {
    const ref = useRef(null)

    return (
        <section className="img-container">
            <div ref={ref}>
                <ProjectCard
                    title={project.title}
                    description={project.description}
                    technologies={project.technologies}
                    gradient={project.gradient}
                    index={index}
                    url={project.url}
                    github={project.github}
                />
            </div>
        </section>
    )
}

export function ProjectsSection({ projects, onViewProject, y1, y2 }: ProjectsSectionProps) {
    const containerRef = useRef<HTMLDivElement>(null)
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end end"]
    })
    const opacity = useTransform(scrollYProgress, [0, 0.95, 1], [1, 1, 0])
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001,
    })

    return (
        <>
            {/* Projects Section */}
            <section className="py-16 md:py-32 relative overflow-hidden px-4">
                <div className="container mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true, margin: "-100px" }}
                        className="text-center mb-12 md:mb-20"
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: true }}
                            className="inline-block px-3 md:px-4 py-2 glass-panel rounded-full text-xs md:text-sm mb-4 md:mb-6"
                        >
                            <span className="text-gradient">Selected Work</span>
                        </motion.div>

                        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold">
                            <AnimatedText stagger className="text-gradient glow-text">
                                Featured Projects
                            </AnimatedText>
                        </h2>
                    </motion.div>

                    <div id="example" ref={containerRef}>
                        {projects.map((project, index) => (
                            <ProjectItem key={index} project={project} index={index} />
                        ))}
                        <motion.div 
                            className="progress" 
                            style={{ 
                                scaleX,
                                opacity
                            }} 
                        />
                        <StyleSheet />
                    </div>
                </div>

                {/* Background decorative elements */}
                <motion.div
                    style={{ x: y1 }}
                    className="absolute top-1/2 left-0 w-32 md:w-64 h-32 md:h-64 bg-primary/5 rounded-full blur-3xl"
                />
                <motion.div
                    style={{ x: y2 }}
                    className="absolute bottom-1/2 right-0 w-32 md:w-64 h-32 md:h-64 bg-secondary/5 rounded-full blur-3xl"
                />
            </section>
        </>
    )
}

/**
 * ==============   Styles   ================
 */

function StyleSheet() {
    return (
        <style>{`
        html {
            scroll-snap-type: y mandatory;
        }

        .img-container {
            height: 100vh;
            scroll-snap-align: start;
            display: flex;
            justify-content: center;
            align-items: center;
            position: relative;
        }

        .img-container > div {
            width: 600px;
            height: 500px;
            margin: 20px;
            display: flex;
            justify-content: center;
            align-items: center;
        }

        .img-container img {
            width: 300px;
            height: 400px;
        }

        @media (max-width: 500px) {
            .img-container > div {
                width: 350px;
                height: 400px;
            }

            .img-container img {
                width: 150px;
                height: 200px;
            }
        }

        #example {
            display: flex;
            flex-direction: column;
            align-items: center;
        }
    `}</style>
    )
}