import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { useState } from "react";
import Lightbox from "../Components/popupGallery/Lightbox";

export default function OngoingProjectsPage2() {


  const [open, setOpen] = useState(false);
  const [images, setImages] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!images.length) return;
    const img = new Image();
    img.src = images[currentIndex];
    const nextIndex = (currentIndex + 1) % images.length;
    const nextImg = new Image();
    nextImg.src = images[nextIndex];
  }, [currentIndex, images]);

  const galleries = {
    KeystoneOffice: [

      "/images/gallerynew/ko/1.png",
      "/images/gallerynew/ko/2.png",
      "/images/gallerynew/ko/3.jpg",
      "/images/gallerynew/ko/4.jpg",
      "/images/gallerynew/ko/5.jpg",
      "/images/gallerynew/ko/6.png",
      "/images/gallerynew/ko/7.png",
      "/images/gallerynew/ko/8.png",
      "/images/gallerynew/ko/9.jpg",

    ],
    Globus: [
      "/images/gallerynew/globus/1.jpg",
      "/images/gallerynew/globus/2.jpg",
      "/images/gallerynew/globus/3.jpg",
      "/images/gallerynew/globus/4.jpg",
      "/images/gallerynew/globus/5.jpg",
      "/images/gallerynew/globus/6.jpg",
      "/images/gallerynew/globus/7.jpg",

    ],
    Oasis: [
      "/images/gallerynew/oasis/1.jpg",
      "/images/gallerynew/oasis/2.jpg",
      "/images/gallerynew/oasis/3.jpg",
      "/images/gallerynew/oasis/4.jpg",
      "/images/gallerynew/oasis/5.jpg",
      "/images/gallerynew/oasis/6.jpg",
      "/images/gallerynew/oasis/7.jpg",
      "/images/gallerynew/oasis/8.jpg",
      "/images/gallerynew/oasis/9.jpg",
    ],
    Shub: [
      "/images/gallerynew/shub/1.jpg",
      "/images/gallerynew/shub/2.jpg",
      "/images/gallerynew/shub/3.jpg",
      "/images/gallerynew/shub/4.jpg",
      "/images/gallerynew/shub/5.png",
      "/images/gallerynew/shub/6.jpg",
      "/images/gallerynew/shub/7.jpg",
      "/images/gallerynew/shub/8.jpg",
      "/images/gallerynew/shub/9.jpg",
      "/images/gallerynew/shub/10.jpg",
      "/images/gallerynew/shub/11.jpg",
      "/images/gallerynew/shub/12.jpg",
      "/images/gallerynew/shub/13.jpg",
      "/images/gallerynew/shub/14.png",


    ],
    Varnam: [
      "/images/gallerynew/varnam/1.jpg",
      "/images/gallerynew/varnam/2.jpg",
      "/images/gallerynew/varnam/3.png",
      "/images/gallerynew/varnam/4.png",
      "/images/gallerynew/varnam/5.png",
      "/images/gallerynew/varnam/6.png",
      "/images/gallerynew/varnam/7.png",
      "/images/gallerynew/varnam/8.jpg",
      "/images/gallerynew/varnam/9.jpg",
      "/images/gallerynew/varnam/10.jpg",
      "/images/gallerynew/varnam/11.jpg",
      "/images/gallerynew/varnam/12.jpg",
      "/images/gallerynew/varnam/13.jpg",
      // "/images/gallerynew/varnam/14.jpg",
      "/images/gallerynew/varnam/15.jpg",
      "/images/gallerynew/varnam/16.jpg",
      "/images/gallerynew/varnam/17.jpg",
    ],

    Aum: [
      "/images/gallerynew/aum/1.jpg",
      "/images/gallerynew/aum/2.jpg",

    ],
    Kwalitee: [
      "/images/gallerynew/kwalitee/1.png",
      "/images/gallerynew/kwalitee/2.png",
      "/images/gallerynew/kwalitee/3.png",
      "/images/gallerynew/kwalitee/4.png",

    ],

    RandomBox: [
      "/images/gallerynew/random-box/1.jpg",
      "/images/gallerynew/random-box/2.jpg",
      "/images/gallerynew/random-box/3.jpg",
      "/images/gallerynew/random-box/4.png",
      "/images/gallerynew/random-box/5.jpg",
      "/images/gallerynew/random-box/6.jpg",
      "/images/gallerynew/random-box/7.jpg",
      "/images/gallerynew/random-box/8.jpg",
      "/images/gallerynew/random-box/9.jpg",
      "/images/gallerynew/random-box/10.jpg",
      "/images/gallerynew/random-box/11.jpg",
      "/images/gallerynew/random-box/12.jpg",
      "/images/gallerynew/random-box/13.jpg",
      "/images/gallerynew/random-box/14.jpg",
      "/images/gallerynew/random-box/15.jpg",
      "/images/gallerynew/random-box/16.jpg",
      "/images/gallerynew/random-box/17.jpg",
      "/images/gallerynew/random-box/18.jpg",
    ],

    nilaya: [
      // "/images/gallerynew/nilaya/ni-1.jpg",
      // "/images/gallerynew/nilaya/ni-2.jpg",
      "/images/gallerynew/nilaya/ni-3.jpg",
      "/images/gallerynew/nilaya/ni-4.jpg",
      "/images/gallerynew/nilaya/ni-5.jpg",
      "/images/gallerynew/nilaya/ni-6.jpg",
      "/images/gallerynew/nilaya/ni-7.jpg",
      "/images/gallerynew/nilaya/ni-8.jpg",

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
        <title>Best Interior Designers in Chennai | Keystone Promoters</title>

        {/* Meta Description */}
        <meta
          name="description"
          content="Keystone Promoters, among the best interior designers in Chennai, highlights interior projects focused on detail, modern aesthetics, and practical design."
        />

        {/* Canonical URL */}
        <link rel="canonical" href="/interior" />

        {/* Schema Markup */}
      </Helmet>

      <h1 style={{ display: "none" }}>best interior designers in chennai</h1>

      <div className="ongoingProjectsPage ongoingnewpage">
        {/* Banner */}
        <div>
          {/* <div className="detailPageBanners">
          <h5
            className="secondHeadingText"
            data-aos="fade-up"
            data-aos-duration="1000"
          >
            Live in
          </h5>
          <h5
            className="secondHeadingText"
            data-aos="fade-up"
            data-aos-duration="1300"
          >
            Progress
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
              Ongoing Projects
            </span>
          </div>
        </div> */}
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
                <li onClick={() => (window.location.href = "/architecture")}>
                  Architecture
                </li>
                <li
                  className="activestatus"
                  onClick={() => (window.location.href = "/interior")}
                >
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

              {/* <div className="eachprojectcards" onClick={() => openGallery(galleries.nilaya)}>
                <div className="imagehoveranimationse">
                  <img
                    src="/images/gallerynew/nilaya/ni-3.jpg"
                    alt="interior design in chennai"
                  />
                </div>

                <p className="subHeadingText text-hover-underline">Nilaya</p>
              </div> */}


              <div className="eachprojectcards" onClick={() => openGallery(galleries.KeystoneOffice)}>
                <div className="imagehoveranimationse">
                  <img
                    src="/images/ongoing-images/keystone-commercial-main.webp"
                    alt="home interior designer near me"
                  />
                </div>

                <p className="subHeadingText text-hover-underline">
                  Keystone Office
                </p>
              </div>

              <div className="eachprojectcards" onClick={() => openGallery(galleries.Varnam)}>
                <div className="imagehoveranimationse">
                  <img
                    src="/images/ongoing-images/varnam.webp"
                    alt="interiors in chennai"
                  />
                </div>

                <p className="subHeadingText text-hover-underline">Varnam</p>
              </div>

              <div className="eachprojectcards" onClick={() => openGallery(galleries.Shub)}>
                <div className="imagehoveranimationse">
                  <img
                    src="/images/ongoing-images/shub.webp"
                    alt="interior design services"
                  />
                </div>

                <p className="subHeadingText text-hover-underline">Shub</p>
              </div>


              <div className="eachprojectcards" onClick={() => openGallery(galleries.RandomBox)}>
                <div className="imagehoveranimationse">
                  <img
                    src="/images/ongoing-images/random-box-main.webp"
                    alt="top 10 architects in chennai"
                  />
                </div>

                <p className="subHeadingText text-hover-underline">
                  Random box
                </p>
              </div>

              <div className="eachprojectcards" onClick={() => openGallery(galleries.Oasis)}>
                <div className="imagehoveranimationse">
                  <img
                    src="/images/ongoing-images/oasis-residential-main-img.webp"
                    alt="living room interior design"
                  />
                </div>

                <p className="subHeadingText text-hover-underline">Oasis</p>
              </div>

              <div className="eachprojectcards" onClick={() => openGallery(galleries.Globus)}>
                <div className="imagehoveranimationse">
                  <img
                    src="/images/ongoing-images/globus-main.webp"
                    alt="modern interior design"
                  />
                </div>

                <p className="subHeadingText text-hover-underline ">Globus</p>
              </div>

              <div className="eachprojectcards" onClick={() => openGallery(galleries.Aum)}>
                <div className="imagehoveranimationse">
                  <img
                    src="/images/ongoing-images/aum-residence-mainimg.webp"
                    alt="interior designers near me"
                  />
                </div>

                <p className="subHeadingText text-hover-underline">Aum</p>
              </div>

              {/* <div className="eachprojectcards" onClick={() => openGallery(galleries.Kwalitee)}>
                <div className="imagehoveranimationse">
                  <img
                    src="/images/ongoing-images/kwalitee-main.webp"
                    alt="interior design in chennai"
                  />
                </div>

                <p className="subHeadingText text-hover-underline">Kwalitee</p>
              </div> */}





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
