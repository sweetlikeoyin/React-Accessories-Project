import { Link } from "react-router";
import { Header } from "../Component/Header";
import { formatMoney } from "../utils/money";
import { Products } from "../starting-code/products";
import { ProductDetailing } from "../starting-code/ProductDetailing";
export function CheckoutPage() {
  return (
    <>
      <Header />
      <div className="mt-8 mx-5 lg:ml-72">
        <div className="w-fit">
          <h1 className="text-2xl font-semibold text-gray-700">All Products</h1>
          <div className="w-1/2 h-0.5 bg-red-500 mt-0.5 ml-16"></div>
        </div>

        <div className="grid grid-cols-2 mr-5 md:grid-cols-3 lg:grid-cols-[repeat(5,180px)] gap-8 grid-rows-5 md:grid-rows-4 lg:grid-rows-2 mt-10">
          {Products.map((product) => (
            <div key={product.id} className="w-full min-w-0">
              <div className="w-40 md:w-44 h-32 md:h-44  bg-[#ece9f2] rounded-md relative">
                <Link
                  to={`/ProductDetails/${product.id}`}
                  className="block w-full h-full"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="cursor-pointer w-full h-full object-contain p-4 transition-transform duration-300 hover:scale-105"
                  />
                </Link>

                <Link
                  to={`/ProductDetails/${product.id}`}
                  aria-label="View product"
                  className="w-5 h-5 bg-white rounded-full p-1 absolute top-2 right-2"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"
                    />
                  </svg>
                </Link>
              </div>

              <Link to={`/ProductDetails/${product.id}`} className="block mt-2">
                <p className="font-semibold text-base truncate">
                  {product.name}
                </p>
                <p className="text-sm truncate mt-1">{product.style}</p>

                <div className="flex items-center gap-2">
                  <h2>{product.stars}</h2>
                  <img
                    src={`/assets/ratings/ratings/rating-${Math.round(Number(product.stars) * 2) * 5}.svg`}
                    alt={`${product.stars} stars`}
                    className="w-20"
                  />
                </div>
              </Link>

              <Link
                to={`/ProductDetails/${product.id}`}
                className="flex items-center gap-7"
              >
                <h2>{formatMoney(product.priceCents)}</h2>
                <button className="cursor-pointer hidden lg:block text-sm w-full max-w-24 px-3 pt-1 pb-6 h-auto max-h-6 rounded-2xl border border-gray-300">
                  Buy Now
                </button>
              </Link>
            </div>
          ))}
        </div>
      </div>

      <div>
        <footer>
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-center gap-5 mx-8 lg:mx-auto lg:gap-36 mt-10">
            <div className="">
              <h1 className="font-semibold text-2xl">
                <span className="text-orange-500">Q</span>uickCart
              </h1>
              <p className="pt-5">
                Lorem Ipsum is simply dummy text of the printing and typesetting
                <br />
                industry. Lorem Ipsum has been the industry's standard dummy
                text <br /> ever since the 1500s, when an unknown printer took a
                galley of type <br /> and scrambled it to make a type specimen
                book.
              </p>
            </div>

            <div className="">
              <h5 className="font-semibold pb-3">Company</h5>
              <nav className="flex flex-col gap-1 [&>a]:hover:underline">
                <Link to="/">Home</Link>
                <Link to="/">About us</Link>
                <Link to="/">Contact Us</Link>
                <Link to="/">Privacy Policy</Link>
              </nav>
            </div>

            <div className="mb-2 lg:mb-14">
              <p className="font-semibold pb-3">Get in touch</p>
              <nav className="flex flex-col">
                <a>+23409051557614</a>
                <a>falowooyindamola2018@gmail.com </a>
              </nav>
            </div>
          </div>

          <div className=" md:px-16 lg:px-32 lg:pt-12 text-gray-600">
            <div className="mt-10 border-t border-gray-500/30 py-4 text-center text-xs md:text-sm text-gray-500">
              Copyright 2026 © QuickCart. All rights reserved.
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
