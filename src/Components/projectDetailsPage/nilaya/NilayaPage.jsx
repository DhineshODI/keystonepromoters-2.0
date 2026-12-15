import { Helmet } from "react-helmet-async";
import Banner from "./Banner"
import RoseSection from './RoseSection'
import SectionContent from './SectionContent'
import LocationHilights from './LocationHighlights'
import Specification from './Specification'
import Amenities from './Amenities'
import FloorPlan from './FloorPlan'



export default function ProjectDetailMainPage() {
  return (
    <>
      <Helmet>
        {/* Page Title */}
        <title>2 & 3 BHK flats in OMR, Chennai | Keystone Promoters</title>

        {/* Meta Description */}
        <meta
          name="description"
          content="2 & 3 BHK apartments for sale in OMR,Chennai at Spectra by Keystone Promoters, with 1704–1792 sq.ft homes offering quality design, open space and smart amenities."
        />

        {/* Canonical URL */}
        <link rel="canonical" href="/ongoing-projects/spectra" />

        {/* Schema Markup */}
      </Helmet>

      <h1 style={{ display: "none" }}>apartment for sale in OMR,Chennai</h1>

          <div className="projectDetailPage nilayaaaapageee">
              <Banner />
              <RoseSection />
              <SectionContent />
              <Amenities />
              <Specification />
              <LocationHilights />
              <FloorPlan/>
      </div>
    </>
  );
}
