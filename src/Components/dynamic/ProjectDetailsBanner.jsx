import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export default function ProjectDetailBanner({ data }) {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false,
    });
  }, []);

  return (
    <div className={`detailPageBanners ${data.bannerClass}`}>
      {/* Title */}
      <h5
        className="secondHeadingText"
        data-aos="fade-up"
        data-aos-duration="500"
      >
        {data.title}
      </h5>

      {/* Details */}
      <div
        className="projectDetailFlexdiv"
        data-aos="fade-up"
        data-aos-duration="800"
      >
        {data.details.map((item, index) => (
          <div className="projectDetailIconSection" key={index}>
            <img src={item.icon} alt={item.text} />
            <span className="mainheadingText">{item.text}</span>
          </div>
        ))}
      </div>

      {/* Breadcrumb */}
      <div
        className="BreadCrumSection"
        data-aos="fade-up"
        data-aos-duration="1000"
      >
        {data.breadcrumbs.map((crumb, index) => (
          <div
            key={index}
            style={{ display: "flex", alignItems: "center", gap: "8px" }}
          >
            {crumb.href ? (
              <a
                href={crumb.href}
                className="subHeadingText text-hover-underline"
              >
                {crumb.label}
              </a>
            ) : (
              <span className="subHeadingText text-hover-underline">
                {crumb.label}
              </span>
            )}

            {index !== data.breadcrumbs.length - 1 && (
              <span className="subHeadingText">-</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}