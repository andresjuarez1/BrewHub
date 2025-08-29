import { toast } from "react-hot-toast";
import EditIcon from "../atoms/icons/EditIcon";
import Notifier from "../atoms/display/Notifier";
import ToggleSwitch from "../atoms/forms/ToggleSwitch";
import TrashIcon from "../atoms/icons/TrashIcon";
import useUserContext from "../shared/hook/useUserContext";
import { authRequestConfig, request } from "../shared/HTTP/Request";
import UserAttribute from "../shared/interface/UserAttributes";
import useUserListContext from "../shared/hook/userUserListContext";
import Modal from "../organisms/Modal";
import { useState } from "react";

export default function UserTableRow({
  userData,
}: {
  userData: UserAttribute;
}) {
  const { user } = useUserContext();
  const { remove, addOrUpdate } = useUserListContext();
  const [isModalActive, setIsModalActive] = useState(false);

  function formatDate(dateString: string) {
    const options: Intl.DateTimeFormatOptions = {
      day: "2-digit",
      month: "short",
      year: "numeric",
    };

    const formattedDate = new Date(dateString).toLocaleDateString(
      "es-ES",
      options
    );
    const [day, month, year] = formattedDate.split(" ");
    return `${day}/${month.charAt(0).toUpperCase() + month.slice(1)}/${year}`;
  }

  return (
    <>
      <Modal
        isActive={isModalActive}
        setIsActive={setIsModalActive}
        user={userData}
        onSubmit={(_, u) => {
          request
            .put<UserAttribute>(
              `/api/user/${userData.id}`,
              u,
              authRequestConfig(user?.token)
            )
            .then((response) => {
              addOrUpdate(response.data as UserAttribute);
              toast.success(`Se actualizó a ${userData.name} correctamente.`);
            });
        }}
      />
      <tr className="border-t border-gray-200 hover:bg-gray-100 even:bg-[#FBF8F3] even:hover:bg-[#eee6d9] transitio-all duration-300">
        <td className="py-5 px-5 text-sm lg:text-base">{userData.name}</td>
        <td className="py-5 px-5 text-sm lg:text-base">{userData.email}</td>
        <td className="py-5 px-5 text-sm lg:text-base">{formatDate(userData.createdAt)}</td>
        <td className="py-5 px-5 flex items-center gap-2 text-[#1a1a1a] ">
          <ToggleSwitch
            isActive={userData.isActive}
            onChange={() => {
              request
                .put(
                  `/api/user/${userData.id}`,
                  {
                    name: userData.name,
                    email: userData.email,
                    role: userData.role,
                    isActive: !userData.isActive,
                  },
                  authRequestConfig(user?.token)
                )
                .then((response) => {
                  addOrUpdate(response.data as UserAttribute);
                  toast.success(
                    `Se actualizó a ${userData.name} correctamente.`
                  );
                });
            }}
          />
          <button
            className=""
            onClick={() => {
              setIsModalActive(true);
            }}
          >
            <EditIcon />
          </button>
          <button
            className=""
            onClick={() => {
              request
                .delete(
                  `/api/user/${userData.id}`,
                  authRequestConfig(user?.token)
                )
                .then(() => {
                  remove(userData.id);
                  toast.success("Usuario eliminado con éxito");
                });
            }}
          >
            <Notifier />
            <TrashIcon />
          </button>
        </td>
      </tr>
    </>
  );
}
