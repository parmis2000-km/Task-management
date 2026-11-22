import { useQuery } from "@tanstack/react-query";
import { Navigate } from "react-router-dom";
import Loading from "../components/common/Loading";
import { getme } from "../services/getmefn";

export default function ProtectedUser({ children }) {

  const { data, isPending } = useQuery({
    queryKey: ["me"],
    retry: false,
    queryFn: getme,
  });

  if (isPending) {
    return <Loading />;
  }
  if (!data) {
    return <Navigate to="/sign-in" replace />;
  }



  if (data.userData.role !== "user") {
  return <Navigate to="/sign-in" replace />;
}
    return children;

}
