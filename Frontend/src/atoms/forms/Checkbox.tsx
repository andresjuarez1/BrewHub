export default function Checkbox({
  defaultChecked,
  onInput,
}: {
  defaultChecked: boolean;
  onInput?: React.FormEventHandler;
}) {
  return (
    <input
      type="checkbox"
      className="mr-2 border-2 border-gray-300 rounded-lg focus:ring-2 accent-orange-700 ring-0 focus:ring-orange-300 h-5 w-5"
      defaultChecked={defaultChecked}
      onInput={onInput}
    />
  );
}
