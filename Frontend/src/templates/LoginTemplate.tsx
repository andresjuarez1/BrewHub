import LoginForm from "../organisms/LoginForm";

export default function LoginTemplate() {
  return (
    <div className="flex items-center justify-center lg:justify-start min-h-screen bg-[url('images/background-login.webp')] bg-cover bg-no-repeat">
      <div className="absolute inset-0 bg-gray-100 opacity-10"></div>
      <LoginForm />
    </div>
  );
}
