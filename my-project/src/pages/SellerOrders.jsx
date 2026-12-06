import { Link } from "react-router";
import opened from "../assets/opened case.webp";
import comfort from "../assets/comfort headphone.webp";
import sony from "../assets/sony earpod.webp";
import camera from "../assets/canon camera.webp";
import smartphone from "../assets/samsung galaxy.webp";
import soundcore from "../assets/pexels-photo-1649771.webp";
import wristwatch from "../assets/wristwatch.webp";
import tech from "../assets/logitech.webp";
import laptop from "../assets/laptop.webp";
import charge from "../assets/fitbit.webp";
import soundlink from "../assets/soundlink.webp";
import playstation from "../assets/header_playstation_image.webp";

export function SellerOrders() {
  return (
    <>
      <div className="w-full max-w-7xl overflow-hidden rounded-md border border-gray-500/20 bg-white">
        <table className="w-full table-fixed">
          <caption className="caption-bottom py-4 text-center text-sm text-gray-500">
            A list of your recent invoices.
          </caption>

          <thead className="text-left text-sm text-gray-900">
            <tr>
              <th className="w-2/5 px-4 py-3 font-medium">Orders</th>
              <th className="py-3 font-medium max-sm:hidden">Date</th>
              <th className="px-20 py-3 font-medium">Customer</th>
              <th className="px-20 py-3 font-medium max-sm:hidden">Payment</th>
              <th className="px-16 py-3 font-medium max-sm:hidden">Status</th>
              <th className="px-10 py-3 font-medium max-sm:hidden">Price</th>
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
              <td className="py-3 max-sm:hidden">25th September, 2025</td>
              <td className="px-24 py-3">Hammed</td>
              <td className="px-18 py-3">
                <div className="w-20 pl-7 py-0.5 bg-green-100 text-green-400 rounded-md">
                  paid
                </div>
              </td>
              <td className="px-6 py-3">
                <div className="w-32 pl-6 py-0.5 bg-orange-100 text-orange-400 rounded-md">
                  Order Placed
                </div>
              </td>
              <td className="px-10 py-3">$399.99</td>
            </tr>
          </tbody>

          <tbody className="text-sm text-gray-700">
            <tr className="border-t border-gray-500/20">
              <td className="px-4 py-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-16 w-18 shrink-0 items-center justify-center overflow-hidden rounded-md bg-[#ece9f2]">
                    <img
                      src={comfort}
                      alt="Earpod"
                      className="h-16 w-12 shrink-0 object-contain mix-blend-multiply"
                    />
                  </div>
                  <span className="truncate">Bose QuietComfort 45</span>
                </div>
              </td>
              <td className="py-3 max-sm:hidden">May 24, 2022</td>
              <td className="px-24 py-3">Okikiola</td>
              <td className="px-18 py-3">
                <div className="w-20 pl-7 py-0.5 bg-green-100 text-green-400 rounded-md">
                  paid
                </div>
              </td>
              <td className="px-6 py-3">
                <div className="w-32 pl-9 py-0.5 bg-purple-100 text-purple-400 rounded-md">
                  Shipping
                </div>
              </td>
              <td className="px-10 py-3">$329.99</td>
            </tr>
          </tbody>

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
                  <span className="truncate">Apple AirPods Pro</span>
                </div>
              </td>
              <td className="py-3 max-sm:hidden">April 21, 2022</td>
              <td className="px-24 py-3">Abel</td>
              <td className="px-18 py-3">
                <div className="w-20 pl-4 py-0.5 bg-purple-100 text-purple-400 rounded-md">
                  unpaid
                </div>
              </td>
              <td className="px-6 py-3">
                <div className="w-32 pl-6 py-0.5 bg-orange-100 text-orange-400 rounded-md">
                  Order Placed
                </div>
              </td>
              <td className="px-10 py-3">$399.99</td>
            </tr>
          </tbody>

          <tbody className="text-sm text-gray-700">
            <tr className="border-t border-gray-500/20">
              <td className="px-4 py-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-16 w-18 shrink-0 items-center justify-center overflow-hidden rounded-md bg-[#ece9f2]">
                    <img
                      src={sony}
                      alt="earpod"
                      className="h-16 w-12 shrink-0 object-contain mix-blend-multiply"
                    />
                  </div>
                  <span className="truncate">Sony WH-1000XM5</span>
                </div>
              </td>
              <td className="py-3 max-sm:hidden">25th September, 2025</td>
              <td className="px-24 py-3">Aisha</td>
              <td className="px-18 py-3">
                <div className="w-20 pl-6 py-0.5 bg-green-100 text-green-400 rounded-md">
                  paid
                </div>
              </td>
              <td className="px-6 py-3">
                <div className="w-32 pl-8 py-0.5 bg-orange-100 text-orange-400 rounded-md">
                  Delivered
                </div>
              </td>
              <td className="px-10 py-3">$449.99</td>
            </tr>
          </tbody>

          <tbody className="text-sm text-gray-700">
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
              <td className="py-3 max-sm:hidden">April 24, 2022</td>
              <td className="px-24 py-3">Chinedu</td>
              <td className="px-18 py-3">
                <div className="w-20 pl-6 py-0.5 bg-green-100 text-green-400 rounded-md">
                  paid
                </div>
              </td>
              <td className="px-6 py-3">
                <div className="w-32 pl-6 py-0.5 bg-orange-100 text-orange-400 rounded-md">
                  Order Placed
                </div>
              </td>
              <td className="px-10 py-3">$99.99</td>
            </tr>
          </tbody>

          <tbody className="text-sm text-gray-700">
            <tr className="border-t border-gray-500/20">
              <td className="px-4 py-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-16 w-18 shrink-0 items-center justify-center overflow-hidden rounded-md bg-[#ece9f2]">
                    <img
                      src={smartphone}
                      alt="smartphone"
                      className="h-16 w-12 shrink-0 object-contain mix-blend-multiply"
                    />
                  </div>
                  <span className="truncate">Samsung Galaxy S23</span>
                </div>
              </td>
              <td className="py-3 max-sm:hidden">April 24, 2022</td>
              <td className="px-24 py-3">Fatima</td>
              <td className="px-18 py-3">
                <div className="w-20 pl-4 py-0.5 bg-purple-100 text-purple-400 rounded-md">
                  unpaid
                </div>
              </td>
              <td className="px-6 py-3">
                <div className="w-32 pl-8 py-0.5 bg-purple-100 text-purple-400 rounded-md">
                  Shipping
                </div>
              </td>
              <td className="px-10 py-3">$119.99</td>
            </tr>
          </tbody>

          <tbody className="text-sm text-gray-700">
            <tr className="border-t border-gray-500/20">
              <td className="px-4 py-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-16 w-18 shrink-0 items-center justify-center overflow-hidden rounded-md bg-[#ece9f2]">
                    <img
                      src={soundcore}
                      alt="soundcore"
                      className="h-16 w-12 shrink-0 object-contain mix-blend-multiply"
                    />
                  </div>
                  <span className="truncate">Anker Soundcore Q30</span>
                </div>
              </td>
              <td className="py-3 max-sm:hidden">April 24, 2022</td>
              <td className="px-24 py-3">Emeka</td>
              <td className="px-18 py-3">
                <div className="w-20 pl-6 py-0.5 bg-green-100 text-green-400 rounded-md">
                  paid
                </div>
              </td>
              <td className="px-6 py-3">
                <div className="w-32 pl-8 py-0.5 bg-green-100 text-green-400 rounded-md">
                  Delivered
                </div>
              </td>
              <td className="px-10 py-3">$59.99</td>
            </tr>
          </tbody>

          <tbody className="text-sm text-gray-700">
            <tr className="border-t border-gray-500/20">
              <td className="px-4 py-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-16 w-18 shrink-0 items-center justify-center overflow-hidden rounded-md bg-[#ece9f2]">
                    <img
                      src={wristwatch}
                      alt="wristwatch"
                      className="h-16 w-12 shrink-0 object-contain mix-blend-multiply"
                    />
                  </div>
                  <span className="truncate">Apple Watch Series 9</span>
                </div>
              </td>
              <td className="py-3 max-sm:hidden">25th September, 2025</td>
              <td className="px-24 py-3">Ngozi</td>
              <td className="px-18 py-3">
                <div className="w-20 pl-6 py-0.5 bg-green-100 text-green-400 rounded-md">
                  paid
                </div>
              </td>
              <td className="px-6 py-3">
                <div className="w-32 pl-6 py-0.5 bg-orange-100 text-orange-400 rounded-md">
                  Order Placed
                </div>
              </td>
              <td className="px-10 py-3">$349.99</td>
            </tr>
          </tbody>

          <tbody className="text-sm text-gray-700">
            <tr className="border-t border-gray-500/20">
              <td className="px-4 py-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-16 w-18 shrink-0 items-center justify-center overflow-hidden rounded-md bg-[#ece9f2]">
                    <img
                      src={tech}
                      alt="logitech"
                      className="h-16 w-12 shrink-0 object-contain mix-blend-multiply"
                    />
                  </div>
                  <span className="truncate">Logitech MX Master 3S</span>
                </div>
              </td>
              <td className="py-3 max-sm:hidden">25th September, 2025</td>
              <td className="px-24 py-3">Tunde</td>
              <td className="px-18 py-3">
                <div className="w-20 pl-4 py-0.5 bg-purple-100 text-purple-400 rounded-md">
                  unpaid
                </div>
              </td>
              <td className="px-6 py-3">
                <div className="w-32 pl-8 py-0.5 bg-purple-100 text-purple-400 rounded-md">
                  Shipping
                </div>
              </td>
              <td className="px-10 py-3">$89.99</td>
            </tr>
          </tbody>

          <tbody className="text-sm text-gray-700">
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
              <td className="py-3 max-sm:hidden">April 24, 2022</td>
              <td className="px-24 py-3">Bola</td>
              <td className="px-18 py-3">
                <div className="w-20 pl-6 py-0.5 bg-green-100 text-green-400 rounded-md">
                  paid
                </div>
              </td>
              <td className="px-6 py-3">
                <div className="w-32 pl-8 py-0.5 bg-green-100 text-green-400 rounded-md">
                  Delivered
                </div>
              </td>
              <td className="px-10 py-3">$119.99</td>
            </tr>
          </tbody>

          <tbody className="text-sm text-gray-700">
            <tr className="border-t border-gray-500/20">
              <td className="px-4 py-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-16 w-18 shrink-0 items-center justify-center overflow-hidden rounded-md bg-[#ece9f2]">
                    <img
                      src={charge}
                      alt="charge"
                      className="h-16 w-8 shrink-0 object-contain mix-blend-multiply"
                    />
                  </div>
                  <span className="truncate">Fitbit Charge 6</span>
                </div>
              </td>
              <td className="py-3 max-sm:hidden">April 24, 2022</td>
              <td className="px-24 py-3">kemi</td>
              <td className="px-18 py-3">
                <div className="w-20 pl-6 py-0.5 bg-green-100 text-green-400 rounded-md">
                  paid
                </div>
              </td>
              <td className="px-6 py-3">
                <div className="w-32 pl-6 py-0.5 bg-orange-100 text-orange-400 rounded-md">
                  Order Placed
                </div>
              </td>
              <td className="px-10 py-3">$139.99</td>
            </tr>
          </tbody>

          <tbody className="text-sm text-gray-700">
            <tr className="border-t border-gray-500/20">
              <td className="px-4 py-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-16 w-18 shrink-0 items-center justify-center overflow-hidden rounded-md bg-[#ece9f2]">
                    <img
                      src={soundlink}
                      alt="soundlink"
                      className="h-16 w-12 shrink-0 object-contain mix-blend-multiply"
                    />
                  </div>
                  <span className="truncate">Bose SoundLink Flex</span>
                </div>
              </td>
              <td className="py-3 max-sm:hidden">April 24, 2022</td>
              <td className="px-24 py-3">segun</td>
              <td className="px-18 py-3">
                <div className="w-20 pl-6 py-0.5 bg-green-100 text-green-400 rounded-md">
                  paid
                </div>
              </td>
              <td className="px-6 py-3">
                <div className="w-32 pl-8 py-0.5 bg-purple-100 text-purple-400 rounded-md">
                  Shipping
                </div>
              </td>
              <td className="px-10 py-3">$129.99</td>
            </tr>
          </tbody>

          <tbody className="text-sm text-gray-700">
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
                  <span className="truncate">Playstation 5</span>
                </div>
              </td>
              <td className="py-3 max-sm:hidden">April 24, 2022</td>
              <td className="px-24 py-3">Amaka</td>
              <td className="px-18 py-3">
                <div className="w-20 pl-6 py-0.5 bg-green-100 text-green-400 rounded-md">
                  paid
                </div>
              </td>
              <td className="px-6 py-3">
                <div className="w-32 pl-8 py-0.5 bg-green-100 text-green-400 rounded-md">
                  Delivered
                </div>
              </td>
              <td className="px-10 py-3">$79.99</td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
}
