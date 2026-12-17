import ProjectCard from "./ProjectCard";

function ProjectList({ projects }) {

    return (
        <section id="projects">

            <h2>Projects</h2>

            {projects.map((project) => (

                <ProjectCard
                    key={project._id}
                    project={project}
                />

            ))}

        </section>
    );

}

export default ProjectList;
