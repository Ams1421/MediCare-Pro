import SearchBar from "./SearchBar";
import NotificationButton from "./NotificationButton";
import UserProfile from "./UserProfile";

export default function DashboardHeader() {
  return (
    <div className="mb-8 flex items-center justify-between">
      <SearchBar />

      <div className="flex items-center gap-4">
        <NotificationButton />
        <UserProfile />
      </div>
    </div>
  );
}