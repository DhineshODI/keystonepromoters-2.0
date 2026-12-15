import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import Lightbox from "./popupGallery/Lightbox";

export default function OngoingProjectsPage1() {


  const [open, setOpen] = useState(false);
  const [images, setImages] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);


  // Inside Lightbox, when currentIndex changes:
  useEffect(() => {
    // Load current image
    const img = new Image();
    img.src = images[currentIndex];
    // Preload next image
    const nextIndex = (currentIndex + 1) % images.length;
    const nextImg = new Image();
    nextImg.src = images[nextIndex];
  }, [currentIndex, images]);


  const galleries = {
    randombox: [

      // "/images/architecture/random-box/view1.jpg",
      // "/images/architecture/random-box/view2.jpg",
      // "/images/architecture/random-box/view3.jpg",
      // "/images/architecture/random-box/nview.jpg",
      "/images/architecture/random-box/11.jpg",
      "/images/architecture/random-box/22.jpg",
      "/images/architecture/random-box/33.jpg",
      "/images/architecture/random-box/44.jpg",
      "/images/architecture/random-box/55.jpg",



    ],
    edge: [
      "/images/architecture/edge/view1.jpg",
      "/images/architecture/edge/view2.jpg",


    ],
    manat: [
      "/images/architecture/mannat/view1.jpg",


    ],
    clay: [
      "/images/architecture/clay/park2.jpg",
      "/images/architecture/clay/park1.jpg",


    ],
    hub: [
      "/images/architecture/the-hub/clubhouse.jpg",

    ],

    trapezoid: [
      "/images/architecture/trapezoid/dayview.png",
      "/images/architecture/trapezoid/nightview.png",

    ],
    SabariGardenHousing: [
      "/images/architecture/sabari-garden-housing/entrance-view.jpg",

    ],

    yogaInstitute: [
      "/images/architecture/yoga-institute/yoga.jpg",

    ],
    library: [
      "/images/architecture/library-gallery/library.jpg",

    ],
    haritham: [
      "/images/architecture/haritham/view1.jpg",

    ],

    nilaya: [
      "/images/gallerynew/nilaya/nar-1.jpg",
      "/images/gallerynew/nilaya/nar-2.jpg",
      "/images/gallerynew/nilaya/nar-3.jpg",
      "/images/gallerynew/nilaya/nar-4.jpg",

    ],








  };

  const openGallery = (gallery) => {
    setImages(gallery);
    setCurrentIndex(0);
    setOpen(true);
  };




  const OnGoingProjectsData = [
    {
      id: 1,
      ProjectTitle: "Spectra",
      ProjectLocation: "Keelkattalai, Chennai",
      BHKStatus: "2 & 3",
      units: "41",
      unitSize: "1069 - 1608",
      projectImage: "/images/ongoing-images/project-Iisting-projects-image.webp",
      projectLink: "/ongoing-projects/spectra",
    },
  ];

  useEffect(() => {
    AOS.init({
      duration: 1000, // animation speed
      once: false, // run only once
    });
  }, []);

  return (
    <>
      <Helmet>
        {/* Page Title */}
        <title>Architecture & Design | Best Architects in Chennai</title>

        {/* Meta Description */}
        <meta
          name="description"
          content="Keystone Promoters architecture reflects the approach of the best architects in Chennai, blending thoughtful planning, modern aesthetics, and functional living."
        />

        {/* Canonical URL */}
        <link rel="canonical" href="/architecture" />

        {/* Schema Markup */}
      </Helmet>

      <h1 style={{ display: "none" }}>best architects in chennai</h1>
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
                  <img
                    src="/images/joint-venture-banner-icon.webp"
                    alt="apartment for sale in keelkattalai"
                  />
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
                <li onClick={() => (window.location.href = "/apartments")}>
                  Apartments
                </li>
                <li
                  className="activestatus"
                  onClick={() => (window.location.href = "/architecture")}
                >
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
              {/* <div className="eachprojectcards">
              <div className="imagehoveranimationse">
                <img src="/images/ongoing-images/Spectra-image.webp" alt="" />
              </div>

              <p className="subHeadingText ">Spectra</p>
            </div> */}

              {/* <div className="eachprojectcards" onClick={() => openGallery(galleries.nilaya)}>
                <div className="imagehoveranimationse">
                  <img
                    src="/images/gallerynew/nilaya/nar-1.jpg"
                    alt="architectural rendering services"
                    className="w-full md:min-h-[277px]"
                  />
                </div>

                <p className="subHeadingText text-hover-underline">Nilaya</p>
              </div> */}

              <div className="eachprojectcards" onClick={() => openGallery(galleries.randombox)}>
                <div className="imagehoveranimationse">
                  <img
                    src="/images/ongoing-images/random-box-main.webp"
                    alt="top 10 architects in chennai"
                  />
                </div>

                <p className="subHeadingText text-hover-underline">
                  Random Box
                </p>
              </div>

              <div className="eachprojectcards" onClick={() => openGallery(galleries.edge)}>
                <div className="imagehoveranimationse">
                  <img
                    src="/images/ongoing-images/edge-new.webp"
                    alt="top architects in chennai"
                  />
                </div>

                <p className="subHeadingText text-hover-underline">Edge</p>
              </div>

              <div className="eachprojectcards" onClick={() => openGallery(galleries.manat)}>
                <div className="imagehoveranimationse">
                  <img
                    src="/images/ongoing-images/mannat-main.webp"
                    alt="best house architects"
                  />
                </div>

                <p className="subHeadingText text-hover-underline">Mannat</p>
              </div>

              <div className="eachprojectcards" onClick={() => openGallery(galleries.clay)}>
                <div className="imagehoveranimationse">
                  <img
                    src="/images/ongoing-images/clay.webp"
                    alt="best architecture firms in chennai"
                  />
                </div>

                <p className="subHeadingText text-hover-underline">Clay</p>
              </div>

              <div className="eachprojectcards" onClick={() => openGallery(galleries.hub)}>
                <div className="imagehoveranimationse">
                  <img
                    src="/images/ongoing-images/hub.webp"
                    alt="architect construction"
                  />
                </div>

                <p className="subHeadingText text-hover-underline ">The hub</p>
              </div>

              <div className="eachprojectcards" onClick={() => openGallery(galleries.trapezoid)}>
                <div className="imagehoveranimationse">
                  <img
                    src="/images/ongoing-images/trapezoid-1.webp"
                    alt="architect and construction"
                  />
                </div>

                <p className="subHeadingText text-hover-underline">Trapezoid</p>
              </div>

              <div className="eachprojectcards" onClick={() => openGallery(galleries.SabariGardenHousing)}>
                <div className="imagehoveranimationse">
                  <img
                    src="/images/ongoing-images/sabari-garden-mainimg-768x538.webp"
                    alt="architecture firms in chennai"
                  />
                </div>

                <p className="subHeadingText text-hover-underline ">
                  Sabari Garden Housing
                </p>
              </div>

              <div className="eachprojectcards" onClick={() => openGallery(galleries.yogaInstitute)}>
                <div className="imagehoveranimationse">
                  <img
                    src="/images/ongoing-images/yoga-768x538.webp"
                    alt="best architects in chennai"
                  />
                </div>

                <p className="subHeadingText text-hover-underline">
                  Yoga Institute
                </p>
              </div>

              <div className="eachprojectcards" onClick={() => openGallery(galleries.library)}>
                <div className="imagehoveranimationse">
                  <img
                    src="/images/ongoing-images/library-main-img-768x538.webp"
                    alt="building architect near me"
                  />
                </div>

                <p className="subHeadingText text-hover-underline">Library</p>
              </div>

              <div className="eachprojectcards" onClick={() => openGallery(galleries.haritham)}>
                <div className="imagehoveranimationse">
                  <img
                    src="/images/ongoing-images/haritham-residence-mainimg-768x538.webp"
                    alt="architectural rendering services"
                  />
                </div>

                <p className="subHeadingText text-hover-underline">Haritham</p>
              </div>



            </div>
          </div>
        </div>

        {/* Ongoing Projects*/}
      </div>

      <Lightbox
        isOpen={open}
        images={images}
        currentIndex={currentIndex}
        setCurrentIndex={setCurrentIndex}
        onClose={() => setOpen(false)}
      />
    </>
  );
}
