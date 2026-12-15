import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect, useState } from "react";
import VideoModal from "../../modal/VideoModal";
export default function ProjectDetailSectionContent() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation speed
      once: false, // run only once
    });
  }, []);

  const [isVideoOpen, setIsVideoOpen] = useState(false);

  return (
    <>
      <div
        className="mainContainerDetailProject"
        data-aos="fade-up"
        data-aos-duration="1000"
      >
        <div className="ProjectDetailSectionContentSection">
          <img
            className="projectDetailBannerIMageMain"
            src="/images/project-detail/nilaya.jpeg"
            alt="apartments in keelkattalai"
          />

          <div className="spectraprojectdetailssection">
            <div className="projectDetailProjectName">
              <div className="mainconatinerprojectflex">
                <img
                  src="/images/project-detail/builind-icon-pink.svg"
                  alt=""
                />
                <div className="projectNameDetailPage">
                  <h5>Nilaya</h5>
                  <p>OMR, Chennai</p>
                </div>
              </div>

              <div className="projectNameDetailPage projectdetailflex">
                <img src="/images/project-detail/bed-icon-pink.svg" alt="" />

                <div className="flex items-end gap-2">
                  <h5>3 BHK</h5>
                  <p className="uppercase">(Premium) </p>
                </div>
              </div>

              <div className="mainconatinerprojectflex">
                <img src="/images/project-detail/addressicon.png" alt="" />
                <div className="projectNameDetailPage">
                  <h5>Perungudi</h5>
                  <p>OMR, Chennai</p>
                </div>
              </div>
            </div>

            <div className="noffloorswidth">
              <div>
                <p className="nooffloors">
                  Land Area :<span> 11840 Sq.ft</span>{" "}
                </p>
                <p className="nooffloors">
                  {/* Building area :<span> 32,500</span>{" "} */}
                  Floors :<span> S + 5 Floors </span>{" "}
                </p>
                <p className="nooffloors">
                  Total Units :<span> 20 </span>{" "}
                </p>
                <p className="nooffloors">
                  3 BHK :<span> 1704 - 1792 Sq.ft.</span>{" "}
                </p>
                <p className="nooffloors nilayarerea">
                  RERA No :<span> TNRERA/29/BLG/0335/2026</span>{" "}
                </p>
                <p className="nooffloors">
                  CMDA No :<span> OL-PP/NHRB/0240/2026</span>{" "}
                </p>

                <div className="flex items-center gap-3 mt-10 mb-4 nilayayadetails">
                  <img
                    src="/images/project-detail/callcolor.png"
                    alt=""
                    className="md:w-10 md:h-10 w-7 h-7 nilayayadetailsimggg"
                  />
                  <a href="tel:9940008855">
                    <span className="mainheadingText tracking-normal! transition-all  hover:text-[#b36fad]">
                      9940008855
                    </span>
                  </a>
                </div>

                <div className="flex items-center gap-3 ">
                  <img
                    src="/images/project-detail/play-button.png"
                    alt=""
                    className="md:w-10 md:h-10 w-7 h-7 nilayayadetailsimggg"
                  />
                  <a
                    onClick={() => setIsVideoOpen(true)}
                    className=" tracking-normal! mainheadingText hover:text-[#b36fad] cursor-pointer"
                  >
                    Walkthrough Video
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <VideoModal
        isOpen={isVideoOpen}
        onClose={() => setIsVideoOpen(false)}
        videoUrl="https://www.youtube.com/embed/5iW-zB-nAnQ"
        title="Walkthrough Video"
      />
    </>
  );
}
