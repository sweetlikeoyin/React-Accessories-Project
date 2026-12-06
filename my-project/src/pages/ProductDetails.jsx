import { Link, useParams } from "react-router";
import { Fragment } from "react";
import twopod from "../assets/two pieces.webp";
import opened from "../assets/opened case.webp";
import uppod from "../assets/up case.webp";
import { Header } from "../Component/Header";
import { Products } from "../starting-code/products";
import { formatMoney } from "../utils/money";
import { ProductDetailing } from "../starting-code/ProductDetailing";

export function ProductDetails() {
  const { id } = useParams();

  return (
    <>
      <Header />
      <div className="flex flex-col md:flex-row md:items-start md:justify-center gap-5 md:gap-20">
        {ProductDetailing.filter((item) => item.id === id).map(
          (productDetailing) => (
            <Fragment key={productDetailing.id}>
              {/* Image column */}
              <div className="pt-10 md:pt-20 mx-10 md:mx-0 shrink-0">
                <div className="w-full max-w-96 md:max-w-72 rounded-xl bg-[#ece9f2] p-4 md:p-6">
                  <div className="flex h-60 w-full max-w-96 items-center md:items-start justify-center rounded-md bg-[#ece9f2] md:block md:h-auto md:min-h-66 md:max-w-60 md:pl-7.5 md:pt-6">
                    <img
                      src={productDetailing.image}
                      alt="Earpod"
                      className="mt-30 md:mt-0 w-full max-w-64 md:max-w-46"
                    />
                  </div>
                </div>

                <div className="mt-8 md:mt-6 flex flex-row gap-2">
                  <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-md bg-[#ece9f2]">
                    <img
                      src={productDetailing.image}
                      alt="Earpod"
                      className="h-full w-full object-contain mix-blend-multiply"
                    />
                  </div>
                  {productDetailing.id === "accesories-0" && (
                    <>
                      <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-md bg-[#ece9f2]">
                        <img
                          src={twopod}
                          alt="Two pod"
                          className="h-full w-full object-contain mix-blend-multiply"
                        />
                      </div>
                      <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-md bg-[#ece9f2]">
                        <img
                          src={opened}
                          alt="Opened case"
                          className="h-full w-full object-contain mix-blend-multiply"
                        />
                      </div>
                      <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-md bg-[#ece9f2]">
                        <img
                          src={uppod}
                          alt="Pod upright"
                          className="h-full w-full object-contain mix-blend-multiply"
                        />
                      </div>
                    </>
                  )}
                </div>
              </div>
              {/* Text column */}
              <div className="pt-3 md:pt-20 mx-8 md:mx-0 md:max-w-lg md:shrink-0">
                <p className="text-3xl font-semibold text-gray-700">
                  {productDetailing.name}
                </p>

                <div className="flex items-center gap-2 mt-2 md:mt-5">
                  <p className="flex items-center gap-1 text-lg">
                    <img
                      src={`/assets/ratings/ratings/rating-${
                        Math.round(
                          parseFloat(
                            String(productDetailing.stars).replace(/[()]/g, ""),
                          ) * 2,
                        ) * 5
                      }.svg`}
                      alt={`${productDetailing.stars} stars`}
                      className="w-20"
                    />
                  </p>
                  <h1 className="text-gray-800">{productDetailing.stars}</h1>
                </div>

                <p className="mt-3 text-base font-normal text-gray-900">
                  {productDetailing.info}
                </p>

                <div className="flex items-baseline-last gap-2 mt-5">
                  <span className="font-medium text-2xl text-gray-700">
                    {formatMoney(productDetailing.priceCent)}
                  </span>
                  <span className="font-semibold line-through text-gray-800/60">
                    {formatMoney(productDetailing.cancel)}
                  </span>
                </div>

                <div className="border-b border-gray-300 mt-7"></div>

                <div className="flex items-center justify-start gap-20 mt-8">
                  <div className="flex flex-col gap-6">
                    <p>Brand</p>
                    <p>Color</p>
                    <p>Category</p>
                  </div>
                  <div className="flex flex-col text-gray-400 gap-6">
                    <p>Generic</p>
                    <p>Multi</p>
                    <p>{productDetailing.category}</p>
                  </div>
                </div>

                <Link to="/signin">
                  <div className="flex items-center pt-10 gap-4">
                    <button className="flex-1 bg-[#ece9f2] p-3">
                      Add to Cart
                    </button>
                    <button className="flex-1 bg-orange-500 p-3 text-white">
                      Buy Now
                    </button>
                  </div>
                </Link>
              </div>
            </Fragment>
          ),
        )}
      </div>

      <div>
        <h2 className="ml-8 lg:ml-75 mt-10 lg:mt-20 text-2xl font-semibold text-gray-800">
          Popular Products
        </h2>

        <div className="grid grid-cols-2 mr-5 md:grid-cols-3 lg:grid-cols-[repeat(5,180px)] gap-8 mt-10 ml-8 lg:ml-75 grid-rows-5 md:grid-rows-4 lg:grid-rows-2">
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
      <div className="text-center">
        <Link
          to="/checkout"
          className="inline-block w-full max-w-40 py-3 text-gray-400 text-sm rounded-md border border-gray-400 mt-8"
        >
          See More
        </Link>
      </div>

      <footer>
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-center gap-5 mx-8 lg:mx-auto lg:gap-36 mt-10">
          <div className="">
            <h1 className="font-semibold text-2xl">
              <span className="text-orange-500">Q</span>uickCart
            </h1>
            <p className="pt-5">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              <br />
              industry. Lorem Ipsum has been the industry's standard dummy text{" "}
              <br /> ever since the 1500s, when an unknown printer took a galley
              of type <br /> and scrambled it to make a type specimen book.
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
            Copyright 2026 © FalowoOyindamola.dev All rights reserved.
          </div>
        </div>
      </footer>
    </>
  );
}
