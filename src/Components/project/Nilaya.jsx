import ProjectDetailBanner from "../../Components/dynamic/ProjectDetailsBanner";
import { ProjectData } from "../../data/ProjectData";
import ProjectDetailRoseSection from "../dynamic/ProjectDetailRoseSection";
import ProjectDetailSectionContent from "../dynamic/ProjectDetailSectionContent";

export default function Nilaya() {
    return <>
        <div className="projectDetailPage">
            <ProjectDetailBanner data={ProjectData.nilaya} />
            <ProjectDetailRoseSection data={ProjectData.nilaya.roseSection} />
            <ProjectDetailSectionContent data={ProjectData.nilaya.contentSection}
    />
        </div>

    </>;
}