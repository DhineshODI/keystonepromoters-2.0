import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export default function ProjectDetailRoseSection({
data}) {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false,
    });
  }, []);

  return (
    <div className="afterMainBG">
      <div className="container max-w-7xl mx-auto px-4">
        <div className="lowconatinersectionafterbanner">
          <div className="bannerafterSectionMAIN">
            {/* Left */}
            <div className="firstbannerafterSectionMAIN">
              <div data-aos="fade-left" data-aos-duration="1000">
                <h2 className="gettknowHeading">{data.title}</h2>

                <h2 className="visitOurOFficetext">
                  {data.heading}
                </h2>
              </div>
            </div>

            {/* Center */}
            <div className="seondbannerafterSectionMAIN">
              <img src={data.image} alt={data.imageAlt} />
            </div>

            {/* Right */}
            <div
              className="thirdbannerafterSectionMAIN"
              data-aos="fade-right"
              data-aos-duration="1100"
            >
              <div style={{ marginTop: "15px" }}>
                <p className="contactPageAddress">
                  {data.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}