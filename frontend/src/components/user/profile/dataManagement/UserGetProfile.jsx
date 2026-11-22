import { useQuery } from "@tanstack/react-query";
import Profile from "./UserProfile";
import { getUserProfile } from "../../../../services/userService";
import Loading from "../../../common/Loading";
import Error from "../../../common/Error";

export default function UserGetProfile() {
  const {
    data,
    isPending,
    isError,
  } = useQuery({
    queryKey: ["userProfile"],
    queryFn: getUserProfile,
  });
  if (isPending) {
    return <Loading />;
  }
  if (isError) {
    return <Error />;
  }
  return <Profile user={data.user} />;
}
