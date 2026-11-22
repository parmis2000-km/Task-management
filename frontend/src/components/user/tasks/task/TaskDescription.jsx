// done

export default function TaskDescription({ task }) {
  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
      <h2 className="mb-3 font-bold text-gray-900">توضیحات وظیفه</h2>

      <p className="text-sm leading-7 text-gray-600">
        {task?.taskDescription
          ? task?.taskDescription
          : "توضیحی برای این وظیفه ثبت نشده است."}
      </p>
    </section>
  );
}
