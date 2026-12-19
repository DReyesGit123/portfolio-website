import { useRef } from "react";

function ProjectCard({ project }) {

    const dialogRef = useRef(null);
    const videoRef = useRef(null);

    const isMinesweeper = project.title === "Minesweeper";

    function openPopup() {
        dialogRef.current?.showModal();
    }

    function closePopup() {
        videoRef.current?.pause();
        dialogRef.current?.close();
    }

    return (
        <>
            <button
                type="button"
                className="project-card"
                onClick={openPopup}
            >
                <h3>{project.title}</h3>

                <p>{project.shortDescription}</p>

                <p>
                    <strong>Programming Language:</strong>{" "}
                    {project.technology}
                </p>

                <span>View Project Details</span>
            </button>

            <dialog
                ref={dialogRef}
                className="project-popup"
                onClose={() => videoRef.current?.pause()}
            >
                <h2>{project.title}</h2>

                <p>
                    <strong>Programming Language:</strong>{" "}
                    {project.technology}
                </p>

                <h3>Project Description</h3>

                <ul className="project-description-list">
    {project.description
        ?.split("\n")
        .filter((line) => line.trim() !== "")
        .map((line, index) => (
            <li key={index}>{line.trim()}</li>
        ))}
</ul>

                {isMinesweeper && (
                    <div className="gameplay-demo">

                        <h3>Gameplay Demonstration</h3>

                        <video
                            ref={videoRef}
                            controls
                            preload="metadata"
                            width="100%"
                        >
                            <source
                                src="/videos/minesweeper.mp4"
                                type="video/mp4"
                            />

                            Your browser does not support video playback.
                        </video>

                    </div>
                )}

                {project.title === "Image Processor" && (
    <div className="gameplay-demo">

        <h3>Image Processor Demonstration</h3>

        <video
            ref={videoRef}
            controls
            preload="metadata"
            width="100%"
        >
            <source
                src="/videos/imageprocessor.mp4"
                type="video/mp4"
            />

            Your browser does not support video playback.
        </video>

    </div>
)}


                <button
                    type="button"
                    className="close-button"
                    onClick={closePopup}
                >
                    Close
                </button>
            </dialog>
        </>
    );
}

export default ProjectCard;