import { Link } from "react-router";
import opened from "../assets/opened case.webp";
import comfort from "../assets/Comfort Headphone.webp";
import smartphone from "../assets/samsung galaxy.webp";
import garmin from "../assets/wristwatch.webp";
import playstation from "../assets/header_playstation_image.webp";
import camera from "../assets/canon camera.webp";
import macbook from "../assets/header_macbook_image.webp";
import sony from "../assets/sony earpod.webp";
import projector from "../assets/projector.webp";
import laptop from "../assets/laptop.webp";

export function ProductList() {
  return (
    <>
      <div>
        <h1> All Products</h1>

        <div className="w-full max-w-5xl overflow-hidden pb-3 rounded-md border border-gray-500/20 bg-white">
          <table className="w-full table-fixed">
            <thead className="text-left text-sm text-gray-900">
              <tr>
                <th className="w-2/5 px-4 py-3 font-medium">Product</th>
                <th className="px-4 py-3 font-medium max-sm:hidden">
                  Category
                </th>
                <th className="px-4 py-3 font-medium">Price</th>
                <th className="px-4 py-3 font-medium max-sm:hidden">Action</th>
              </tr>
            </thead>

            <tbody className="text-sm text-gray-700">
              <tr className="border-t border-gray-500/20">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-16 w-18 shrink-0 items-center justify-center overflow-hidden rounded-md bg-[#ece9f2]">
                      <img
                        src={opened}
                        alt="Earpod"
                        className="h-16 w-12 shrink-0 object-contain mix-blend-multiply"
                      />
                    </div>
                    <span className="truncate">Apple AirPods Pro 2nd gen</span>
                  </div>
                </td>
                <td className="px-4 py-3 max-sm:hidden">Earphone</td>
                <td className="px-4 py-3">$399.99</td>
                <td className="px-4 py-3 max-sm:hidden">
                  <Link
                    to="/ProductDetails/accesories-0"
                    className="mt-3 w-32 h-9 font-semibold pl-4 inline-flex text-white items-center gap-1 rounded-md bg-orange-600 text-sm"
                  >
                    Public View
                    <svg
                      className="w-5"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M13 5h6v6M19 5l-9 9M18 13v5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"
                      />
                    </svg>
                  </Link>
                </td>
              </tr>

              <tr className="border-t border-gray-500/20">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-16 w-18 shrink-0 items-center justify-center overflow-hidden rounded-md bg-[#ece9f2]">
                      <img
                        src={comfort}
                        alt="Headphone"
                        className="h-16 w-12 shrink-0 object-contain mix-blend-multiply"
                      />
                    </div>
                    <span className="truncate">Bose QuietComfort 45</span>
                  </div>
                </td>
                <td className="px-4 py-3 max-sm:hidden">Headphone</td>
                <td className="px-4 py-3">$329.99</td>
                <td className="px-4 py-3 max-sm:hidden">
                  <Link
                    to="/ProductDetails/accesories-0.5"
                    className="mt-3 w-32 h-9 font-semibold pl-4 inline-flex text-white items-center gap-1 rounded-md bg-orange-600 text-sm"
                  >
                    Public View
                    <svg
                      className="w-5"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M13 5h6v6M19 5l-9 9M18 13v5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"
                      />
                    </svg>
                  </Link>
                </td>
              </tr>

              <tr className="border-t border-gray-500/20">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-16 w-18 shrink-0 items-center justify-center overflow-hidden rounded-md bg-[#ece9f2]">
                      <img
                        src={smartphone}
                        alt="Smartphone"
                        className="h-16 w-12 shrink-0 object-contain mix-blend-multiply"
                      />
                    </div>
                    <span className="truncate">Samsung Galaxy S23</span>
                  </div>
                </td>
                <td className="px-4 py-3 max-sm:hidden">Smartphone</td>
                <td className="px-4 py-3">$799.99</td>
                <td className="px-4 py-3 max-sm:hidden">
                  <Link
                    to="/ProductDetails/accesories-1"
                    className="mt-3 w-32 h-9 font-semibold pl-4 inline-flex text-white items-center gap-1 rounded-md bg-orange-600 text-sm"
                  >
                    Public View
                    <svg
                      className="w-5"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M13 5h6v6M19 5l-9 9M18 13v5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"
                      />
                    </svg>
                  </Link>
                </td>
              </tr>

              <tr className="border-t border-gray-500/20">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-16 w-18 shrink-0 items-center justify-center overflow-hidden rounded-md bg-[#ece9f2]">
                      <img
                        src={garmin}
                        alt="wristwatch"
                        className="h-16 w-12 shrink-0 object-contain mix-blend-multiply"
                      />
                    </div>
                    <span className="truncate">Garmin Venu 2</span>
                  </div>
                </td>
                <td className="px-4 py-3 max-sm:hidden">Earphone</td>
                <td className="px-4 py-3">$349.99</td>
                <td className="px-4 py-3 max-sm:hidden">
                  <Link
                    to="/ProductDetails/accesories-2"
                    className="mt-3 w-32 h-9 font-semibold pl-4 inline-flex text-white items-center gap-1 rounded-md bg-orange-600 text-sm"
                  >
                    Public View
                    <svg
                      className="w-5"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M13 5h6v6M19 5l-9 9M18 13v5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"
                      />
                    </svg>
                  </Link>
                </td>
              </tr>

              <tr className="border-t border-gray-500/20">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-16 w-18 shrink-0 items-center justify-center overflow-hidden rounded-md bg-[#ece9f2]">
                      <img
                        src={playstation}
                        alt="playstation"
                        className="h-16 w-12 shrink-0 object-contain mix-blend-multiply"
                      />
                    </div>
                    <span className="truncate">PlayStation 5</span>
                  </div>
                </td>
                <td className="px-4 py-3 max-sm:hidden">Accessories</td>
                <td className="px-4 py-3">$499.99</td>
                <td className="px-4 py-3 max-sm:hidden">
                  <Link
                    to="/ProductDetails/accesories-3"
                    className="mt-3 w-32 h-9 font-semibold pl-4 inline-flex text-white items-center gap-1 rounded-md bg-orange-600 text-sm"
                  >
                    Public View
                    <svg
                      className="w-5"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M13 5h6v6M19 5l-9 9M18 13v5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"
                      />
                    </svg>
                  </Link>
                </td>
              </tr>

              <tr className="border-t border-gray-500/20">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-16 w-18 shrink-0 items-center justify-center overflow-hidden rounded-md bg-[#ece9f2]">
                      <img
                        src={camera}
                        alt="camera"
                        className="h-16 w-12 shrink-0 object-contain mix-blend-multiply"
                      />
                    </div>
                    <span className="truncate">Canon EOS R5</span>
                  </div>
                </td>
                <td className="px-4 py-3 max-sm:hidden">Camera</td>
                <td className="px-4 py-3">$3899.99</td>
                <td className="px-4 py-3 max-sm:hidden">
                  <Link
                    to="/ProductDetails/accesories-4"
                    className="mt-3 w-32 h-9 font-semibold pl-4 inline-flex text-white items-center gap-1 rounded-md bg-orange-600 text-sm"
                  >
                    Public View
                    <svg
                      className="w-5"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M13 5h6v6M19 5l-9 9M18 13v5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"
                      />
                    </svg>
                  </Link>
                </td>
              </tr>

              <tr className="border-t border-gray-500/20">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-16 w-18 shrink-0 items-center justify-center overflow-hidden rounded-md bg-[#ece9f2]">
                      <img
                        src={macbook}
                        alt="macbook"
                        className="h-16 w-12 shrink-0 object-contain mix-blend-multiply"
                      />
                    </div>
                    <span className="truncate">MacBook Pro 16</span>
                  </div>
                </td>
                <td className="px-4 py-3 max-sm:hidden">Laptop</td>
                <td className="px-4 py-3">$2499.99</td>
                <td className="px-4 py-3 max-sm:hidden">
                  <Link
                    to="/ProductDetails/accesories-5"
                    className="mt-3 w-32 h-9 font-semibold pl-4 inline-flex text-white items-center gap-1 rounded-md bg-orange-600 text-sm"
                  >
                    Public View
                    <svg
                      className="w-5"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M13 5h6v6M19 5l-9 9M18 13v5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"
                      />
                    </svg>
                  </Link>
                </td>
              </tr>

              <tr className="border-t border-gray-500/20">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-16 w-18 shrink-0 items-center justify-center overflow-hidden rounded-md bg-[#ece9f2]">
                      <img
                        src={sony}
                        alt="sony"
                        className="h-16 w-12 shrink-0 object-contain mix-blend-multiply"
                      />
                    </div>
                    <span className="truncate">Sony WF-1000XM5</span>
                  </div>
                </td>
                <td className="px-4 py-3 max-sm:hidden">Earphone</td>
                <td className="px-4 py-3">$299.99</td>
                <td className="px-4 py-3 max-sm:hidden">
                  <Link
                    to="/ProductDetails/accesories-6"
                    className="mt-3 w-32 h-9 font-semibold pl-4 inline-flex text-white items-center gap-1 rounded-md bg-orange-600 text-sm"
                  >
                    Public View
                    <svg
                      className="w-5"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M13 5h6v6M19 5l-9 9M18 13v5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"
                      />
                    </svg>
                  </Link>
                </td>
              </tr>

              <tr className="border-t border-gray-500/20">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-16 w-18 shrink-0 items-center justify-center overflow-hidden rounded-md bg-[#ece9f2]">
                      <img
                        src={projector}
                        alt="projector"
                        className="h-16 w-12 shrink-0 object-contain mix-blend-multiply"
                      />
                    </div>
                    <span className="truncate">Samsung Projector 4k</span>
                  </div>
                </td>
                <td className="px-4 py-3 max-sm:hidden">Accessories</td>
                <td className="px-4 py-3">$1499.99</td>
                <td className="px-4 py-3 max-sm:hidden">
                  <Link
                    to="/ProductDetails/accesories-7"
                    className="mt-3 w-32 h-9 font-semibold pl-4 inline-flex text-white items-center gap-1 rounded-md bg-orange-600 text-sm"
                  >
                    Public View
                    <svg
                      className="w-5"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M13 5h6v6M19 5l-9 9M18 13v5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"
                      />
                    </svg>
                  </Link>
                </td>
              </tr>

              <tr className="border-t border-gray-500/20">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-16 w-18 shrink-0 items-center justify-center overflow-hidden rounded-md bg-[#ece9f2]">
                      <img
                        src={laptop}
                        alt="laptop"
                        className="h-16 w-12 shrink-0 object-contain mix-blend-multiply"
                      />
                    </div>
                    <span className="truncate">ASUS ROG Zephyrus G16</span>
                  </div>
                </td>
                <td className="px-4 py-3 max-sm:hidden">Laptop</td>
                <td className="px-4 py-3">$1999.99</td>
                <td className="px-4 py-3 max-sm:hidden">
                  <Link
                    to="/ProductDetails/accesories-8"
                    className="mt-3 w-32 h-9 font-semibold pl-4 inline-flex text-white items-center gap-1 rounded-md bg-orange-600 text-sm"
                  >
                    Public View
                    <svg
                      className="w-5"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M13 5h6v6M19 5l-9 9M18 13v5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"
                      />
                    </svg>
                  </Link>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <main className="min-w-0 flex-1 p-3 sm:p-6"></main>
      </div>
    </>
  );
}
