import { ReactNode } from "react";
import SideNavigation from "../organisms/SideNavigation";
import ViewHeader from "../organisms/ViewHeader";
import { UserListContextProvider } from "../shared/context/UserListContext";

export default function DashboardTemplate({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="flex min-h-screen min-w-full">
      <SideNavigation className="hidden lg:block w-1/6 top-0 left-0 h-full sticky" />

      <div className="w-full lg:w-5/6 h-screen overflow-y-auto bg-[#F9F4EE]">
        <ViewHeader />
        <UserListContextProvider>{children}</UserListContextProvider>
      </div>
    </div>
  );
}
