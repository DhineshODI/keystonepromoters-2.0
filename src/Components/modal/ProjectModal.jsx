import Aos from "aos";
import ProjectDetailSectionContent from "../Project-Detail-Components/ProjectDetailSectionContent";
import "./ProjectModal.css";
import ProjectDetailsPopup from "./ProjectDetailsPopup";

export default function ProjectModal({
  isOpen,
  project,
  onClose,
}) {
    if (!isOpen || !project) return null;
    
    Aos.init({
  disable: true,
    });
    

  return (
    <div
      className="project-modal-overlay"
      onClick={onClose}
    >
      <div
        className="project-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="modal-close"
          onClick={onClose}
        >
          ×
        </button>

        <ProjectDetailsPopup   project={project}/>

      </div>
    </div>
  );
}