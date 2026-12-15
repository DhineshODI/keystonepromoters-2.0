import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

export default function ProjectDetailsPopup({ project }) {
  useEffect(() => {
    AOS.refresh();
  }, []);

    if (!project) return null;
    

  return (
    <div
      className="mainContainerDetailProject"
      data-aos="fade-up"
      data-aos-duration="1000"
    >
      <div className="ProjectDetailSectionContentSection">
        <img
          className="projectDetailBannerIMageMain"
          src={project.bannerImage}
          alt={project.title}
        />

        <div className="spectraprojectdetailssection">
          <div className="projectDetailProjectName">
            <div className="mainconatinerprojectflex">
              <img
                src="/images/project-detail/builind-icon-pink.svg"
                alt=""
              />

              <div className="projectNameDetailPage">
                <h5>{project.title}</h5>
                <p>{project.location}</p>
              </div>
            </div>

            <div className="projectNameDetailPage projectdetailflex">
              <img
                src="/images/project-detail/bed-icon-pink.svg"
                alt=""
              />

              <div className="flex items-end gap-2">
                <h5>{project.bhk}</h5>
                <p>BHK</p>
              </div>
            </div>
          </div>

          <div className="noffloorswidth">
            <div>
              {/* <p className="nooffloors">
                No of Floors :
                <span>{project.floors}</span>
              </p>

              <p className="nooffloors">
                Land Extent :
                <span>{project.landExtent}</span>
              </p>

              <p className="nooffloors">
                Total Units :
                <span>{project.totalUnits}</span>
              </p>

              <p className="nooffloors">
                3 BHK :
                <span>{project.size3bhk}</span>
              </p>

              <p className="nooffloors">
                2 BHK :
                <span>{project.size2bhk}</span>
              </p> */}
              <p className="nooffloors">
                Land Area : <span>{project.landArea}</span>
              </p>

              <p className="nooffloors">
                Building Area : <span>{project.buildingArea}</span>
              </p>

              <p className="nooffloors">
                Dwelling Unit :  <span>{project.dwellingUnit}</span>
              </p>


            </div>
          </div>
        </div>
          </div>
          
       
    </div>
  );
}