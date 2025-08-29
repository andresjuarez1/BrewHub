export default function Input({
  type,
  placeholder,
  defaultValue,
  onInput,
  required,
}: {
  type: React.HTMLInputTypeAttribute;
  placeholder: string;
  defaultValue: string | number | readonly string[];
  onInput: React.FormEventHandler<HTMLInputElement>;
  required: boolean;
}) {
  return (
    <input
      className="py-2 px-4 border-2 bg-[#f6f2e7] border-orange-200 rounded-lg w-full text-sm mt-2 shadow-lg focus:ring-1 focus:ring-orange-300 outline-none"
      type={type}
      placeholder={placeholder}
      defaultValue={defaultValue}
      onInput={onInput}
      required={required}
    ></input>
  );
}
