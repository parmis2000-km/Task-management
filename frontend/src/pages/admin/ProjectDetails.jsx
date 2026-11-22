import { useParams } from "react-router-dom";
import EditFormPage from "../../components/admin/project/EditFormPage";

export default function ProjectDetails() {
  const { projectId } = useParams();

  console.log(projectId);

  return (
    <>
      {/* <ProjectDetailsForm /> */}
      <EditFormPage/>
    </>
  );
}
