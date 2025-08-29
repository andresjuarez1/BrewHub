import SearchIcon from "../atoms/icons/SearchIcon";

export default function SearchInput({
  placeholder,
  onInput,
}: {
  placeholder: string;
  onInput: React.FormEventHandler<HTMLInputElement>;
}) {
  return (
    <div className="relative w-80">
      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
        <SearchIcon />
      </span>
      <input
        className="bg-white bg-opacity-80 p-2 border border-gray-300 rounded-lg placeholder:font-normal outline-none focus:ring-2 focus:ring-orange-300 text-sm pl-10 w-full py-3 shadow-sm transition-all"
        type="search"
        placeholder={placeholder}
        onInput={onInput}
      />
    </div>
  );
}
