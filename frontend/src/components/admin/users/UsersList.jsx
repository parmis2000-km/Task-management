// done
import UsersPageHeader from "./UsersPageHeader";
import UsersPublicNote from "./UsersPublicNote";
import UsersTable from "./UsersTable";

export default function UsersList() {
  return (
    <div className="mx-auto w-full max-w-7xl py-20">
      {/* Page Header */}

      <UsersPageHeader />

      {/* Public Note */}

      <UsersPublicNote />

      {/* Users Table */}

      <UsersTable />
    </div>
  );
}
