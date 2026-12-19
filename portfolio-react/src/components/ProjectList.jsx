import ProjectCard from "./ProjectCard";

const projectOrder = [
    "Minesweeper",
    "Image Processor",
    "RLE Image Compressor",
    "BlackJack Game",
    "Lotto Simulator"
];

function ProjectList({ projects }) {

    const getPosition = (title) => {
        const normalizedTitle = title.trim().toLowerCase();

        const index = projectOrder.findIndex(
            (name) => name.toLowerCase() === normalizedTitle
        );

        return index === -1 ? projectOrder.length : index;
    };

    const sortedProjects = [...projects].sort(
        (a, b) => getPosition(a.title) - getPosition(b.title)
    );

    return (
        <section id="projects">

            <h2>Personal & In-Class Projects</h2>

<div className="project-columns">

    {/* LEFT COLUMN */}
    <div className="project-column">
        {sortedProjects.slice(0, 2).map((project) => (
            <ProjectCard
                key={project._id}
                project={project}
            />
        ))}
    </div>

    {/* RIGHT COLUMN */}
    <div className="project-column">
        {sortedProjects.slice(2, 5).map((project) => (
            <ProjectCard
                key={project._id}
                project={project}
            />
        ))}
    </div>

</div>

        </section>
    );
}

export default ProjectList;