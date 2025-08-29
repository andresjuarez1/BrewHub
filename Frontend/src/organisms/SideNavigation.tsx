import { Logo } from "../atoms/media/Logo";
import LogOutIcon from "../atoms/icons/LogOutIcon";
import NavigationButton from "../molecules/NavigationButton";
import useUserContext from "../shared/hook/useUserContext";
import { authRequestConfig, request } from "../shared/HTTP/Request";
import ListNavigationButtons from "./ListNavigationButtons";
import { useNavigate } from "react-router-dom";

export default function SideNavigation({ className }: { className?: string }) {
  const { user, clearUserData } = useUserContext();
  const navigate = useNavigate();
  function logoutHandler() {
    request
      .get("/api/auth/logout", authRequestConfig(user?.token))
      .then(() => {
        clearUserData();
        navigate("/");
      })
      .catch(() => {
        clearUserData();
        navigate("/");
      });
  }
  return (
    <>
      <nav
        className={"h-screen bg-[#4B3623] flex flex-col justify-between " + className}
      >
        <div className="h-3/4">
          <div className="flex justify-center items-center pb-4">
            <Logo version="white" className="h-16" />
          </div>
          <ListNavigationButtons />
        </div>

        <div className="h-1/4 w-full flex items-end">
          <NavigationButton
            icon={<LogOutIcon />}
            text="Cerrar Sesión"
            to="/"
            disabled={false}
            className="text-orange-100 ml-3 w-full hover:bg-[#f0a14d] mb-2 mr-3 transition-all duration-300 flex items-center"
            onClick={logoutHandler}
          />
        </div>
      </nav>
    </>
  );
}
