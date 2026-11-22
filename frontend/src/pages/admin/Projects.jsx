import CreateFormPage from "../../components/admin/project/create/CreateFormPage";
import ProjectCard from "../../components/admin/project/projectList/ProjectCard";


export default function Projects() {
  return (
    <>
      <section className="w-full  py-5 mx-auto min-h-screen lg:flex lg:justify-center lg:gap-6">
        <div className="lg:w-2/3 lg:overflow-y-auto lg:h-screen lg:scrollbar-none ">
          <CreateFormPage/>
        </div>
        <div className="lg:w-1/3 lg:pt-19 lg:overflow-y-auto lg:h-screen lg:scrollbar-none">
          <ProjectCard />
        </div>
      </section>
    </>
  );
}
