import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import ProjectModal from "./modal/ProjectModal";

export default function AppartmentsPage() {

  const [selectedProject, setSelectedProject] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const openProject = (project) => {
    setSelectedProject(project);
    setModalOpen(true);
  };

  const OnGoingProjectsData = [
    {
      id: 1,
      ProjectTitle: "Spectra",
      ProjectLocation: "Keelkattalai, Chennai",
      BHKStatus: "2 & 3",
      units: "41",
      unitSize: "1069 - 1608",
      projectImage:
        "/images/ongoing-images/project-Iisting-projects-image.webp",
      projectLink: "/ongoing-projects/spectra",
    },
  ];

  useEffect(() => {
    AOS.init({
      duration: 1000, // animation speed
      once: false, // run only once
    });
  }, []);

  const projects = {
    spectra: {
      title: "Spectra",
      location: "Keelkattalai, Chennai",
      bannerImage: "/images/project-detail/project-detail-project-banner.webp",
      bhk: "2 & 3",
      // floors: "Stilt + 5 Floors",
      // landExtent: "22,058 Sq.ft.",
      // totalUnits: "41",
      // size3bhk: "1481 - 1608 Sq.ft.",
      // size2bhk: "1069 - 1159 Sq.ft.",
      landArea: "22058 Sq.ft",
      buildingArea: "58,000 Sq.ft",
      dwellingUnit: "41",
    },


    scape: {
      title: "The Scape",
      location: "S.Kolathur, Chennai",
      bannerImage: "/images/ongoing-images/scape-main.webp",
      bhk: "2 & 3",

      landArea: "12,264 Sq.ft",
      buildingArea: "27,000 Sq.ft",
      dwellingUnit: "24",
    },


    grove: {
      title: "The Grove",
      location: "Pallikaranai, Chennai.",
      bannerImage: "/images/ongoing-images/groove.webp",
      bhk: "2 & 3",

      landArea: "14,580 Sq.ft",
      buildingArea: "24,000 Sq.ft",
      dwellingUnit: "24",
    },


    northPoint: {
      title: "North Point",
      location: "Keelkattalai, Chennai.",
      bannerImage: "/images/ongoing-images/north-point-mainimg.webp",
      bhk: "2 & 3",
      // floors: "Stilt + 4 Floors",
      // landExtent: "18,500 Sq.ft.",
      // totalUnits: "36",
      // size3bhk: "1350 - 1550 Sq.ft.",
      // size2bhk: "980 - 1180 Sq.ft.",
      landArea: "6,576 Sq.ft",
      buildingArea: "11,420 Sq.ft",
      dwellingUnit: "12",
    },



  };

  return (
    <>
      <Helmet>
        {/* Page Title */}
        <title>Completed Projects in Chennai | Keystone Promoters</title>

        {/* Meta Description */}
        <meta
          name="description"
          content="Keystone Promoters has successfully delivered completed projects in Chennai, building quality homes through trusted planning, clear compliance, and lasting value."
        />

        {/* Canonical URL */}
        <link rel="canonical" href="/ " />

        {/* Schema Markup */}
        <script type="application/ld+json">
          {`
                {
                  "@context": "https://schema.org",
                  "@type": "RealEstateAgent",
                  "name": "Keystone Promoters",
                  "image": "https://keystonepromoters.com/images/keystone-detailpage-logo.webp",
                  "@id": "",
                  "url": "https://keystonepromoters.com/",
                  "telephone": "9940008855",
                  "address": {
                    "@type": "PostalAddress",
                    "streetAddress": "Door No.1, GF-A, Amace Ganga Sarojini Street, Mahalingapuram, Nungambakkam,",
                    "addressLocality": "Chennai",
                    "postalCode": "600034",
                    "addressCountry": "IN"
                  } ,
                  "sameAs": [
                    "https://www.instagram.com/keystone_promoters/",
                    "https://www.facebook.com/keystonechennai/",
                    "https://www.youtube.com/@KeystonePromoters",
                    "https://www.linkedin.com/company/keystone-promoters-pvt-ltd---india/about/"
                  ] 
                }
                  `}
        </script>
      </Helmet>

      <h1 style={{ display: "none" }}>promoters in chennai</h1>

      <div className="ongoingProjectsPage ongoingnewpage">
        {/* Banner */}
        <div>
          <div className="detailPageBanners">
            <h5
              className="secondHeadingText"
              data-aos="fade-up"
              data-aos-duration="1000"
            >
              Crafted to
            </h5>
            <h5
              className="secondHeadingText"
              data-aos="fade-up"
              data-aos-duration="1300"
            >
              Completion
            </h5>

            <div
              className="BreadCrumSection"
              data-aos="fade-up"
              data-aos-duration="1500"
            >
              <a href="/" className="subHeadingText  text-hover-underline">
                Home
              </a>
              <span className="subHeadingText">-</span>
              <span className="subHeadingText text-hover-underline">
                COMPLETED PROJECTS
              </span>
            </div>
          </div>
        </div>
        {/* Banner */}

        {/* After-Banner-Section */}

        <div className="afterMainBG">
          <div className="container max-w-7xl mx-auto px-4 ">
            <div className="lowconatinersectionafterbanner">
              <div className="bannerafterSectionMAIN">
                <div
                  className="firstbannerafterSectionMAIN"
                  data-aos="fade-left"
                  data-aos-duration="1000"
                >
                  <div>
                    <h2 className="gettknowHeading">COMPLETED PROJECTS</h2>
                    <h2 className="visitOurOFficetext">
                      {/* Currently Developing your Future Homes */}
                      BUILDING LANDMARKS THAT STAND THE TEST OF TIME
                    </h2>
                  </div>
                </div>
                <div className="seondbannerafterSectionMAIN">
                  {/* <div className="seondbannerafterSectionMAINrow"></div> */}
                  <img src="/images/joint-venture-banner-icon.webp" alt="" />
                </div>
                <div
                  className="thirdbannerafterSectionMAIN"
                  data-aos="fade-right"
                  data-aos-duration="1800"
                >
                  <div style={{ marginTop: "15px" }}>
                    <p className="contactPageAddress">
                      {/* Happy Clients already invested our ongoing projects are your
                    next great oppurtunity. */}
                      Our completed projects reflect the quality, planning and
                      craftsmanship Keystone is known for. These successful
                      developments are now cherished spaces for the families and
                      communities who call them home.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* After-Banner-Section */}

        <div
          className="margintopafterlist"
          data-aos="fade-up"
          data-aos-duration="1000"
        >
          <div className="container max-w-7xl mx-auto px-4 ">
            <div className="ongoingslistflex">
              <ul className="ongoingprojectslist">
                <li
                  onClick={() => (window.location.href = "/apartments")}
                  className="activestatus"
                >
                  Apartments
                </li>
                <li onClick={() => (window.location.href = "/architecture")}>
                  Architecture
                </li>
                <li onClick={() => (window.location.href = "/interior")}>
                  Interior
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Ongoing Projects*/}

        <div
          className="ongoingProjectsDiVMain"
          data-aos="fade-up"
          data-aos-duration="1200"
        >
          <div className="container max-w-7xl mx-auto px-4 ">
            <div className="ongoingnewstyke">

              <div
                className="eachprojectcards"
              // onClick={() => openProject(projects.spectra)}
              >
                <div className="imagehoveranimationse">
                  <img
                    src="/images/ongoing-images/Spectra-image.webp"
                    alt="apartments near Keelkattalai"
                  />
                </div>

                {/* <p className="subHeadingText text-hover-underline ">Spectra</p> */}



                <div className=" py-5 w-full flex xl:flex-row  lg:flex-col md:flex-col sm:flex-row">
                  <div className="w-50">
                    <div className="flex items-center gap-4 border-b-1 border-[#b9aace]  p-2 pb-2 xl:pb-2">
                      <img className="w-10"
                           src="/images/project-detail/builind-icon-pink.svg"
                           alt=""
                         />

                      <div className="">
                        <h5 className="text-[#b070ad] uppercase text-[24px] font-bold leading-none mb-4">{projects.spectra.title}</h5>
                        <p>{projects.spectra.location}</p>
                      </div>
                    </div>
                    

                    <div className="w-full pl-2 py-3 flex items-center gap-4">
                      <img className="w-15"
                         src="/images/project-detail/bed-icon-pink.svg"
                         alt=""
                       />

                      <div className="flex items-start gap-2 ">
                        <h5>{projects.spectra.bhk}</h5>
                        <p>BHK</p>
                      </div>
                    </div>
                  </div>

                  <div className=" lg:border-l-1 md:border-0 border-l-1 border-[#b9aace] pl-4">
                    <div className=" flex flex-col gap-4">

                      <div >
                        <p className="text-[18px] font-bold">Land Area</p>
                          <p>{projects.spectra.landArea}</p>
                      </div>
                       <div >
                        <p className="text-[18px] font-bold">  Building Area</p>
                        <p>{projects.spectra.buildingArea}</p>
                      </div>
                    
                       <div >
                        <p className="text-[18px] font-bold">  Dwelling Unit</p>
                          <p>{projects.spectra.dwellingUnit}</p>
                      </div>
                    
                  

                    </div>
                  </div>
                </div>


              </div>

              <div
                className="eachprojectcards"
              // onClick={() => openProject(projects.scape)}
              >
                <div className="imagehoveranimationse">
                  <img
                    src="/images/ongoing-images/scape-main.webp"
                    alt="apartments near kovilambakkam"
                  />
                </div>

                {/* <p className="subHeadingText text-hover-underline">The Scape</p> */}

                    <div className=" py-5 w-full flex xl:flex-row  lg:flex-col md:flex-col sm:flex-row">
                  <div className="w-50">
                    <div className="flex items-center gap-4 border-b-1 border-[#b9aace]  p-2 pb-2 xl:pb-2">
                      <img className="w-10"
                           src="/images/project-detail/builind-icon-pink.svg"
                           alt=""
                         />

                      <div className="">
                        <h5 className="text-[#b070ad] uppercase text-[24px] font-bold leading-none mb-4">{projects.scape.title}</h5>
                        <p>{projects.scape.location}</p>
                      </div>
                    </div>
                    

                    <div className="w-full pl-2 py-3 flex items-center gap-4">
                      <img className="w-15"
                         src="/images/project-detail/bed-icon-pink.svg"
                         alt=""
                       />

                      <div className="flex items-start gap-2 ">
                        <h5>{projects.scape.bhk}</h5>
                        <p>BHK</p>
                      </div>
                    </div>
                  </div>

                  <div className=" lg:border-l-1 md:border-0 border-l-1 border-[#b9aace] pl-4">
                    <div className=" flex flex-col gap-4">

                      <div >
                        <p className="text-[18px] font-bold">Land Area</p>
                          <p>{projects.scape.landArea}</p>
                      </div>
                       <div >
                        <p className="text-[18px] font-bold">  Building Area</p>
                        <p>{projects.scape.buildingArea}</p>
                      </div>
                    
                       <div >
                        <p className="text-[18px] font-bold">  Dwelling Unit</p>
                          <p>{projects.scape.dwellingUnit}</p>
                      </div>
                    
                  

                    </div>
                  </div>
                </div>



              </div>

              <div
                className="eachprojectcards"
              // onClick={() => openProject(projects.grove)}
              >
                <div className="imagehoveranimationse">
                  <img
                    src="/images/ongoing-images/groove.webp"
                    alt="flats near madipakkam"
                  />
                </div>

                {/* <p className="subHeadingText text-hover-underline">The Grove</p> */}

                     <div className=" py-5 w-full flex xl:flex-row  lg:flex-col md:flex-col sm:flex-row">
                  <div className="w-50">
                    <div className="flex items-center gap-4 border-b-1 border-[#b9aace]  p-2 pb-2 xl:pb-2">
                      <img className="w-10"
                           src="/images/project-detail/builind-icon-pink.svg"
                           alt=""
                         />

                      <div className="">
                        <h5 className="text-[#b070ad] uppercase text-[24px] font-bold leading-none mb-4">{projects.grove.title}</h5>
                        <p>{projects.grove.location}</p>
                      </div>
                    </div>
                    

                    <div className="w-full pl-2 py-3 flex items-center gap-4">
                      <img className="w-15"
                         src="/images/project-detail/bed-icon-pink.svg"
                         alt=""
                       />

                      <div className="flex items-start gap-2 ">
                        <h5>{projects.grove.bhk}</h5>
                        <p>BHK</p>
                      </div>
                    </div>
                  </div>

                  <div className=" lg:border-l-1 md:border-0 border-l-1 border-[#b9aace] pl-4">
                    <div className=" flex flex-col gap-4">

                      <div >
                        <p className="text-[18px] font-bold">Land Area</p>
                          <p>{projects.grove.landArea}</p>
                      </div>
                       <div >
                        <p className="text-[18px] font-bold">  Building Area</p>
                        <p>{projects.grove.buildingArea}</p>
                      </div>
                    
                       <div >
                        <p className="text-[18px] font-bold">  Dwelling Unit</p>
                          <p>{projects.grove.dwellingUnit}</p>
                      </div>
                    
                  

                    </div>
                  </div>
                </div>



              </div>

              <div
                className="eachprojectcards"
              // onClick={() => openProject(projects.northPoint)}
              >
                <div className="imagehoveranimationse">
                  <img
                    src="/images/ongoing-images/north-point-mainimg.webp"
                    alt="apartments near madipakkam"
                  />
                </div>

                {/* <p className="subHeadingText text-hover-underline ">
                  North Point
                </p> */}

                     <div className=" py-5 w-full flex xl:flex-row  lg:flex-col md:flex-col sm:flex-row">
                  <div className="w-50">
                    <div className="flex items-center gap-4 border-b-1 border-[#b9aace]  p-2 pb-2 xl:pb-2">
                      <img className="w-10"
                           src="/images/project-detail/builind-icon-pink.svg"
                           alt=""
                         />

                      <div className="">
                        <h5 className="text-[#b070ad] uppercase text-[24px] font-bold leading-none mb-4">{projects.northPoint.title}</h5>
                        <p>{projects.northPoint.location}</p>
                      </div>
                    </div>
                    

                    <div className="w-full pl-2 py-3 flex items-center gap-4">
                      <img className="w-15"
                         src="/images/project-detail/bed-icon-pink.svg"
                         alt=""
                       />

                      <div className="flex items-start gap-2 ">
                        <h5>{projects.northPoint.bhk}</h5>
                        <p>BHK</p>
                      </div>
                    </div>
                  </div>

                  <div className=" lg:border-l-1 md:border-0 border-l-1 border-[#b9aace] pl-4">
                    <div className=" flex flex-col gap-4">

                      <div >
                        <p className="text-[18px] font-bold">Land Area</p>
                          <p>{projects.northPoint.landArea}</p>
                      </div>
                       <div >
                        <p className="text-[18px] font-bold">  Building Area</p>
                        <p>{projects.northPoint.buildingArea}</p>
                      </div>
                    
                       <div >
                        <p className="text-[18px] font-bold">  Dwelling Unit</p>
                          <p>{projects.northPoint.dwellingUnit}</p>
                      </div>
                    
                  

                    </div>
                  </div>
                </div>



              </div>




            </div>
          </div>
        </div>

        {/* Ongoing Projects*/}
      </div>

      <ProjectModal
        isOpen={modalOpen}
        project={selectedProject}
        onClose={() => setModalOpen(false)}
      />
    </>
  );
}
