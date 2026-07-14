import { Bell } from "lucide-react";

function Navbar() {

    return (

        <div className="bg-white h-16 shadow flex justify-between items-center px-6">

            <input
                type="text"
                placeholder="Search..."
                className="border rounded-lg px-4 py-2 w-80"
            />

            <Bell />

        </div>

    );

}

export default Navbar;