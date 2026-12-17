function ProjectCard({ project }) {

    return (
        <div>

            <h3>{project.title}</h3>

            <p>{project.shortDescription}</p>

            <p>
                <strong>Programming Language:</strong> {project.technology}
            </p>

        </div>
    );

}

export default ProjectCard;