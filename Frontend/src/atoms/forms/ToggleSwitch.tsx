export default function ToggleSwitch({
  isActive,
  onChange,
}: {
  isActive: boolean;
  onChange: () => void;
}) {
  return (
    <div
      className={`w-12 h-6 flex items-center rounded-full p-1 cursor-pointer ${
        isActive ? "bg-[#A65D3C]" : "bg-[#D1B8A1]"
      }`}
      onClick={onChange}
    >
      <div
        className={`bg-white w-4 h-4 rounded-full shadow-md transform ${
          isActive ? "translate-x-6" : "translate-x-0"
        } transition-transform`}
      ></div>
    </div>
  );
}
