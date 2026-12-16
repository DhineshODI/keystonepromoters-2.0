import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import NriFaq from "../Components/NriFaq";
import OngoingProjects from "../Components/OnGoingProjects";
import AOS from "aos";
import "aos/dist/aos.css";

// Brochures that can be requested via /thankyou?brochure=<key>
const BROCHURES = {
  brochure: { href: "/brochure.pdf", fileName: "brochure.pdf" },
  nilaya: { href: "/Nilaya.pdf", fileName: "Nilaya.pdf" },
};

export default function Thankyoupage() {
  const location = useLocation();
  const brochureKey = new URLSearchParams(location.search).get("brochure");
  const brochure = BROCHURES[brochureKey] || null;
  const autoDownloaded = useRef(false);

  useEffect(() => {
    AOS.init({
      duration: 1000, // animation speed
      once: false, // run only once
    });
  }, []);

  // Try to start the download automatically (works on desktop and most
  // Android browsers). Mobile browsers that block it still get the visible
  // "Download Brochure" button below, which always works because it is a
  // direct tap by the user.
  useEffect(() => {
    if (!brochure || autoDownloaded.current) return;
    autoDownloaded.current = true;

    const a = document.createElement("a");
    a.href = brochure.href;
    a.download = brochure.fileName;
    a.rel = "noopener";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }, [brochure]);
  return (
    <>
      <>
        <div className="">
          <div>
            <div className="NriPage thannkyoupage">
              {/* Banner */}
              <div>
                <div className="detailPageBanners NRIbaner">
                  <h5
                    className="secondHeadingText"
                    data-aos="fade-up"
                    data-aos-duration="1000"
                  >
                    Thank you
                  </h5>
                  <h5
                    className="secondHeadingText"
                    data-aos="fade-up"
                    data-aos-duration="1250"
                  ></h5>
                  <p
                    className="subHeadingText"
                    data-aos="fade-up"
                    data-aos-duration="1450"
                  >
                    {/* Every detail is designed with intention-Blending
                    functionality, beauty and innovation to create homes that
                    stand the test of time */}
                    Your submission has been received successfully. Our team
                    will connect with you shortly to provide guidance, support,
                    and next steps for a smooth experience.
                  </p>
                  {brochure && (
                    <a
                      href={brochure.href}
                      download={brochure.fileName}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="thankyouBrochureButton subHeadingText"
                    >
                      Download Brochure
                    </a>
                  )}
                </div>
              </div>
              {/* Banner */}
            </div>
          </div>
        </div>
      </>
    </>
  );
}
