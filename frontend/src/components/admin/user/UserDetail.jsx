import { useNavigate, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

import { getUsers } from "../../../services/users";
import { useEffect } from "react";
import { toast } from "react-toastify";
import UserHeader from "./UserHeader";
import UserInfo from "./UserInfo";

import UserSendNote from "./note/UserSendNote";
import Loading from "../../common/Loading";
import Error from "../../common/Error";
import DevelopmentPlaceholder from "../../progressing/progressingPlaceholder";

export default function UserDetail() {
  const { userId } = useParams();
  const navigate = useNavigate();

  const { data, isError, error, isPending } = useQuery({
    queryKey: ["users"],

    queryFn: getUsers,
  });

  const user = data?.usersList?.find((t) => t._id.toString() === userId);

  useEffect(() => {
    if (isError) {
      toast.error(error.message);
      navigate(data.redirectTo);
    }
  }, [data, isError, error , navigate]);
  if (isPending) {
    return <Loading />;
  }
  if (isError) {
    return <Error />;
  }
  return (
    <div className="mx-auto w-full max-w-7xl py-20">
      {/* Page Header */}

      <UserHeader user={user} />

      {/* User Information */}

      <UserInfo user={user} />

      {/* Performance Stats */}

      {/* <UserPerformance /> */}

      {/* Performance Chart + Summary */}

      {/* <UserChart /> */}

      {/* Tasks */}

      {/* <UserTasks /> */}

      {/* Performance Note */}

      <UserSendNote userId={userId} />
      <DevelopmentPlaceholder title="سایر بخش های این صفحه، در حال توسعه میباشد." />
    </div>
  );
}
