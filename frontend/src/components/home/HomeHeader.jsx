// done

import { Link } from "react-router-dom";

export default function HomeHeader() {
  return (
    <>
      <header className="w-full fixed top-0 right-0 left-0 flex justify-center items-center gap-5 p-3 shadow">
        <Link to="/sign-in">ورود</Link>

        <Link to="/sign-up">ثبت نام</Link>
      </header>
    </>
  );
}
