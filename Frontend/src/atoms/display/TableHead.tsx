import { DataSorted, SortableKey } from "../../shared/interface/Sortable";

export default function TableHead({
  text,
}: {
  text: string;
  sortKey?: SortableKey;
  currentSort?: DataSorted;
  setCurrentSort?: React.Dispatch<React.SetStateAction<DataSorted>>;
}) {
  return (
    <th className="px-5 py-2 lg:py-3 text-sm lg:text-base">{text}</th>
  );
}
