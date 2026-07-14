import {
    LayoutDashboard,
    ShoppingBag,
    UtensilsCrossed,
    TableProperties,
    Settings
} from "lucide-react";

function Sidebar() {

    const menus = [

        {
            name: "Dashboard",
            icon: LayoutDashboard
        },

        {
            name: "Orders",
            icon: ShoppingBag
        },

        {
            name: "Menu",
            icon: UtensilsCrossed
        },

        {
            name: "Tables",
            icon: TableProperties
        },

        {
            name: "Settings",
            icon: Settings
        }

    ];

    return (

        <div className="w-64 bg-white shadow-lg">

            <div className="text-2xl font-bold p-6">

                QRDine

            </div>

            {

                menus.map((item, index) => (

                    <div
                        key={index}
                        className="flex items-center gap-3 p-4 cursor-pointer hover:bg-blue-50"
                    >

                        <item.icon size={20} />

                        {item.name}

                    </div>

                ))

            }

        </div>

    );

}

export default Sidebar;