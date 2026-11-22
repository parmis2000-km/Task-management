// done

import SignOut from "../../common/SignoutBtn";

export default function UserHeader() {
 

  return (
    <header className="fixed left-0 right-0 top-0 z-50 flex h-16 items-center justify-between border-b border-gray-200 bg-white pl-5 pr-20 shadow-sm">
      <div>
        <span className="text-sm font-semibold text-gray-800">
          پنل کاربری
        </span>
      </div>

      <SignOut/>
    </header>
  );
}

