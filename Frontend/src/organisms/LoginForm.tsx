import { FormEvent, useState } from "react";
import Button from "../atoms/forms/Buttons";
import LinkText from "../atoms/forms/LinkText";
import { Logo } from "../atoms/media/Logo";
import Paragraph from "../atoms/display/Paragraph";
import Title from "../atoms/display/Title";
import FormCheckbox from "../molecules/FormCheckbox";
import FormInput from "../molecules/FormInput";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import { request, requestCSFR } from "../shared/HTTP/Request";
import { authenticatedUser } from "../shared/context/UserContext";
import useUserContext from "../shared/hook/useUserContext";
import Notifier from "../atoms/display/Notifier";

export default function LoginForm() {
  const navigate = useNavigate();
  const { saveUser } = useUserContext();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [disabledInputs, setDisabledInputs] = useState(false);
  const [loading, setLoading] = useState(false);

  function accessRequest() {
    console.log("Request sent");
    request
      .post("/api/auth/login", { email, password })
      .then((response) => {
        console.log("Request sent");
        const data = response.data as {
          user: {
            createdAt: string;
            email: string;
            id: number;
            isActive: boolean;
            name: string;
            role: string;
          };
          token: string;
          expireAt: string;
        };
        const user = data.user;
        const currentUser: authenticatedUser = {
          createdAt: user.createdAt,
          email: user.email,
          id: user.id,
          isActive: user.isActive,
          name: user.name,
          role: user.role === "0" ? 0 : 1,
          token: data.token,
          expireAt: data.expireAt,
        };
        saveUser(currentUser);
        navigate("/dashboard");
      })
      .catch((requestError) => {
        if (requestError.response.status < 500) {
          toast.error(requestError.response.data.message);
        } else {
          toast.error(
            "Ha ocurrido un error durante tu autenticación.\nInténtelo más tarde."
          );
        }
      });
  }

  function submitHandler(e: FormEvent) {
    e.preventDefault();
    setDisabledInputs(true);
    setLoading(true);

    requestCSFR()
      .then(accessRequest)
      .catch((CSFRError) => {
        toast.error("Ha ocurrido un error.\nInténtelo más tarde.");
        console.error(CSFRError);
      })
      .then(() => {
        setDisabledInputs(false);
        setLoading(false);
      });
  }

  return (
    <div className="font-montserrat">
      <Notifier />
      {loading && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-xl shadow-xl flex flex-col items-center">
            <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
            <p className="mt-4 text-gray-700 font-semibold">
              Iniciando sesión...
            </p>
          </div>
        </div>
      )}

      <form
        className="w-fit md:w-90 lg:w-[25rem] transform lg:ml-20 bg-white p-4 lg:p-8 rounded-lg translate-0"
        onSubmit={submitHandler}
      >
        <Logo className="mx-auto w-40 my-4" version="color" />
        <Title>Bienvenido a BrewHub</Title>

        <Paragraph>
          Ingresa tu correo y tu contraseña para iniciar sesión.
        </Paragraph>

        <div className="mt-6">
          <FormInput
            type="email"
            placeholder="Escribe tu correo electrónico"
            label="Correo electrónico"
            onInput={(e) => {
              setEmail(e.currentTarget.value);
            }}
          />

          <FormInput
            type="password"
            placeholder="Escribe tu contraseña"
            label="Contraseña"
            onInput={(e) => {
              setPassword(e.currentTarget.value);
            }}
          />
        </div>

        <div className="flex justify-between my-4">
          <FormCheckbox text="Recuérdame" defaultChecked={true} />
          <LinkText to="/" text="¿Olvidaste tu contraseña?" />
        </div>

        <Button submit disabled={disabledInputs}>
          Iniciar Sesión
        </Button>
      </form>
    </div>
  );
}
