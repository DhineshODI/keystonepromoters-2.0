import { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export default function ProjectLocationHighlights() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation speed
      once: false, // run only once
    });
  }, []);
  const locationData = [
    {
      title: "Schools",
      icon: "/images/project-detail/location-school.svg",

      items: [
        "Little Millennium Preschool - 600 m",
        "Sangford Schools - 600 m",
        "Sri Chaitanya Techno School - 1.3 km",
        "American World School - 1.4 km",
      ],
    },
    {
      title: "Hospitals",
      icon: "/images/project-detail/location-hospitals.svg",

      items: [
        "Apollo Speciality Hospital OMR - 1.4 km",
        "GEM Hospital - 550 m",
        "Iswarya Hospital OMR - 1.8 km",
        "AK Multispeciality Healthcare - 300 m",
      ],
    },
    {
      title: "Colleges",
      icon: "/images/project-detail/location-college.svg",

      items: [
        "ISSM Business School - 1.6 km",
        "School of Excellence in Law - 1.4 km",
      ],
    },
      {
      title: "IT Park",
      icon: "/images/project-detail/it-department.png",

      items: [
        "Global Infocity - 700 m",
        "RMZ Millenia Business Park - 950 m",
        "HCL - 1.5 km ",
        "Ascendas IT Park - 2.5 km",
        "International Tech Park - 2.5 km",
      ],
    },
        {
      title: "Entertainment",
      icon: "/images/project-detail/mall.png",

      items: [
        "BSR Mall - 3.0 km",
        "Phoenix Marketcity - 6.5 km",
        "Palladium Mall - 6.5 km",
        "The Marina Mall - 15.2 km",
      ],
    },
    // {
    //   title: "Academy",
    //   icon: "/images/project-detail/location-academy.svg",
    //   items: [
    //     "Aura Badminton Court - 1 km",
    //     "Waves Swim Academy - 1 km",
    //     "MCC Sports Academy - 1.5 km",
    //     "Zeal Wings Academy Institute For Air Hostess - 3.5 km",
    //   ],
    // },
    // {
    //   title: "Travel",
    //   icon: "/images/project-detail/location-transport.svg",

    //   items: [
    //     "Eachangadu Junction - 400 m",
    //     "Metro Corridor - 400 m",
    //     "Perumal Nagar - 850 m",
    //     "Kilkattalai - 1.3 km",
    //     "Pallavaram Railway Station - 5.2 km",
    //     "Velachery Railway Station - 5.2 km",
    //     "Chrompet Railway Station - 5.4 km",
    //     "Chennai Airport - 8.4 km",
    //   ],
    // },
    // {
    //   title: "Nearby Locations",
    //   icon: "/images/project-detail/location-location.svg",
    //   items: [
    //     "Upcoming Metro Station - 300 m",
    //     "Apollo Speciality Hospital, OMR - 600 m",
    //     "Americal International School - 3 km",
    //     "BSR Mal - 3 km",
    //     "Tidel Park - 3 km",
    
    //   ],
    // },
  ];

  const [openIndex, setOpenIndex] = useState(0);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };
  return (
    <>
      <div className="projectlocationshighlights andalso">
        <div className="widthprojectlocationshighlights">
          <div className="container max-w-7xl mx-auto px-4 ">
            <div>
              <div className="locationnewchange">
                <h5
                  class="secondHeadingText textTransform text-center"
                  data-aos="fade-up"
                  data-aos-duration="800"
                >
                  Location Highlights
                </h5>
                <p
                  class="subHeadingText text-center text-[#636465]"
                  data-aos="fade-up"
                  data-aos-duration="1000"
                >
                  Every Element is carefully selected to meet industry standards
                  and elevate your daily living experience
                </p>
              </div>

              <div className="locationadvantageflex">
                <div
                  className="locationimageside"
                  data-aos="fade-left"
                  data-aos-duration="1000"
                >
                  <img
                    src="/images/project-detail/lhimg.jpg"
                    alt="flats for sale in keelkattalai"
                  />

                  <div className="overlayimageprojectdetail">
                    <div className="seocndoverlayimageprojectdetail">

                      {/* https://maps.app.goo.gl/jSYSvQLT2MUSttHbA */}

                      {/* https://maps.app.goo.gl/zxGwZz7XhDHzP3Et7 */}
                      {/* <button className="subHeadingText">
                        Location Map View
                      </button>
                      <div className="subHeadingText"> | </div> */}

                      

                      <a className="text-hover-underline cursor-pointer" href="https://maps.app.goo.gl/L1f6n9k6KXXTahEr7" target="_blank">
                      <button  className="subHeadingText cursor-pointer">
                        Google Map View
                      </button>
                      </a>
                    </div>
                  </div>
                </div>

                <div className="locationcontentside">
                  <div>
                    {locationData.map((section, index) => (
                      <div
                        key={index}
                        className={`accordion-section ${
                          openIndex === index ? "open" : ""
                        }`}
                      >
                        <div
                          className="locationadvantagesicon"
                          onClick={() => toggleAccordion(index)}
                        >
                          <img src={section.icon} alt={section.title} />
                          <p className="nearbyloactions">{section.title}</p>
                        </div>

                        <ul>
                          {section.items.map((item, i) => {
                            const [place, distance] = item.split(" - ");
                            return (
                              <li key={i}>
                                {place}{" "}
                                <span className="distance"> - {distance}</span>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
