import { useParams } from "react-router-dom";
import AdminTaskDetail from "../../components/admin/task/AdminTaskDetail";

export default function TaskDetails() {
  // const {taskId} = useParams()
  // console.log(taskId);
  
  return (
    <>
      <AdminTaskDetail />
    </>
  );
}
