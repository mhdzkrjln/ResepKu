import { TextInput } from "flowbite-react";
import { CgSearch } from "react-icons/cg";

export default function SearchComponent({updateSearchValue}) {
    return (
        <div className="my-2 p-4 flex justify-center">
            <div className="w-200">
                <TextInput
                    id="search"
                    type="text"
                    icon={CgSearch}
                    placeholder="Cari makanan favorit..."
                    required
                    className="border border-gray-100 rounded-lg w-full"
                    onKeyUp={(e) => updateSearchValue(e.target.value)}
                />
            </div>
        </div>
    )
}