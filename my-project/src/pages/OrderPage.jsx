import { Link, NavLink, Outlet } from "react-router";
import icon from "../assets/add_icon.404ff702.svg";
import producticon from "../assets/product_list_icon.969ad185.svg";
import ordericon from "../assets/order_icon.dce6e477.svg";

export function SellerLayout() {
  return (
    <>
      <div>
        <div className="flex flex-row justify-between mt-5">
          <Link to="/#">
            <h1 className="font-semibold text-2xl ml-8 lg:ml-35">
              <span className="text-orange-500">Q</span>uickCart
            </h1>
          </Link>
          <button className="w-28 mr-7 md:mr-42 bg-gray-600 py-1.5 transition hover:bg-orange-600 rounded-full md:border-4 md:border-gray-200 text-white">
            Log out
          </button>
        </div>
        <div className="border-b mt-3 border-gray-200"></div>

        <div className="flex">
          <nav className="w-16 shrink-0 md:w-56 border-r border-gray-200 min-h-screen">
            <NavLink
              to="/sellers"
              end
              className={({ isActive }) =>
                `flex h-12 w-full items-center gap-2 p-2 text-sm transition ${
                  isActive ? "bg-orange-600/10" : "hover:bg-gray-100"
                }`
              }
            >
              <img src={icon} alt="Add Product" width="30" height="25" />
              <span className="hidden md:block">Add Product</span>
            </NavLink>

            <NavLink
              to="/sellers/product-list"
              className={({ isActive }) =>
                `flex h-12 w-full items-center gap-2 p-2 text-sm transition ${
                  isActive ? "bg-orange-600/10" : "hover:bg-gray-100"
                }`
              }
            >
              <img
                src={producticon}
                alt="Product List"
                width="30"
                height="25"
              />
              <span className="hidden md:block">Product List</span>
            </NavLink>

            <NavLink
              to="/sellers/orders"
              className={({ isActive }) =>
                `flex h-12 w-full items-center gap-2 p-2 text-sm transition ${
                  isActive ? "bg-orange-600/10" : "hover:bg-gray-100"
                }`
              }
            >
              <img src={ordericon} alt="Orders" width="30" height="25" />
              <span className="hidden md:block">Orders</span>
            </NavLink>
          </nav>
          <main className="min-w-0 flex-1 p-6">
            <Outlet />
          </main>
        </div>
      </div>
    </>
  );
}
