import { useQuery } from "@tanstack/react-query";
import EditFormPage from "./EditFormPage";
import { getOneProject } from "../../../../services/projects";
import { getUsers } from "../../../../services/users";
import Loading from "../../../common/Loading";
import Error from "../../../common/Error";
import { useParams } from "react-router-dom";

export default function GetOneProjectData() {
  const { projectId } = useParams();

  const { data, isError, isPending } = useQuery({
    queryKey: ["project", projectId],
    queryFn: () => getOneProject(projectId),
    enabled: !!projectId,
  });

  const {
    data: users,
    isError: userError,
    isPending: userPending,
  } = useQuery({
    queryKey: ["users"],
    queryFn: getUsers,
  });

  const selectedMembers =
    users?.usersList?.filter((user) =>
      data?.oneProject?.members?.some(
        (memberId) => memberId === user._id.toString(),
      ),
    ) ?? [];

  const dbuser = users?.usersList?.map((id) => id._id.toString());

  const currentUser = dbuser?.filter((i) =>
    data?.oneProject?.members?.includes(i),
  );

  if (isPending || userPending) {
    return <Loading />;
  }

  if (isError || userError) {
    return <Error />;
  }
  if (!data) {
    return null;
  }

  return (
    <EditFormPage
      data={data}
      users={users}
      isPending={isPending}
      selectedMembers={selectedMembers}
      currentUser={currentUser}
    />
  );
}
