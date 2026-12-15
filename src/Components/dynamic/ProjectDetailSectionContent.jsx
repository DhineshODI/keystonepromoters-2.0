import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export default function ProjectDetailSectionContent({ data }) {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false,
    });
  }, []);

  return (
    <div
      className="mainContainerDetailProject"
      data-aos="fade-up"
      data-aos-duration="1000"
    >
      <div className="ProjectDetailSectionContentSection">
        {/* Banner Image */}
        <img
          className="projectDetailBannerIMageMain"
          src={data.bannerImage}
          alt={data.bannerImageAlt}
        />

        <div className="spectraprojectdetailssection">
          <div className="projectDetailProjectName">
            {/* Project Name */}
            <div className="mainconatinerprojectflex">
              <img src={data.projectIcon} alt={data.projectName} />

              <div className="projectNameDetailPage">
                <h5>{data.projectName}</h5>
                <p>{data.location}</p>
              </div>
            </div>

            {/* BHK */}
            <div className="projectNameDetailPage projectdetailflex">
              <img src={data.bedIcon} alt="Bed Icon" />

              <div className="flex items-end gap-2">
                <h5>{data.bhk}</h5>
                <p>{data.bhkType}</p>
              </div>
            </div>
          </div>

          {/* Specifications */}
          <div className="noffloorswidth">
            <div>
              {data.specifications.map((item, index) => (
                <p className="nooffloors" key={index}>
                  {item.label} : <span>{item.value}</span>
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}