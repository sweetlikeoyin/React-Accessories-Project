import { Link } from "react-router";
import { Header } from "../Component/Header";
import { Products } from "../starting-code/products";
import { ProductDetailing } from "../starting-code/ProductDetailing";
import { formatMoney } from "../utils/money";
import headphone from "../assets/header_headphone_image.webp";
import playstation from "../assets/header_playstation_image.webp";
import macbook from "../assets/header_macbook_image.webp";
import girlheadset from "../assets/girl_with_headphone_image.webp";
import girlearphone from "../assets/girl_with_earphone_image.webp";
import boylaptop from "../assets/boy_with_laptop_image.webp";
import jbl from "../assets/jbl_soundbox_image.webp";
import controller from "../assets/md_controller_image (1).webp";

export function HomePage() {
  return (
    <>
      <Header />
      <div>
        <div>
          <div className="px-4">
            <div className="mx-auto mt-8 w-full max-w-250 overflow-hidden rounded-2xl bg-[#ece9f2]">
              <div className="flex animate-slider hover:[animation-play-state:paused]">
                {/* Slide 1 */}
                <div className="flex w-full shrink-0 flex-col items-center justify-center gap-6 p-6 md:p-10 md:min-h-130 md:flex-row">
                  <div>
                    <p className="text-orange-500 font-semibold text-lg lg:text-base">
                      Limited Time Offer 30% Off
                    </p>
                    <p className="text-3xl font-sans font-semibold lg:text-5xl lg:font-bold lg:text-gray-800 mt-5">
                      Experience Pure Sound - Your Perfect Headphones Awaits!
                    </p>
                    <div className="mt-7 flex items-center justify-between">
                      <Link
                        to="/checkout"
                        className="inline-block w-35 rounded-2xl bg-orange-500 p-1 text-center font-bold text-white"
                      >
                        Buy Now
                      </Link>
                      <div className="flex items-center gap-2 lg:mr-65 font-bold mr-13">
                        <p>Find More</p>
                        <svg
                          className="w-5"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          strokeWidth="1.5"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                          />
                        </svg>
                      </div>
                    </div>
                  </div>
                  <div className="order-first w-full max-w-md md:order-last">
                    <img src={headphone} alt="Headphones" className="w-full" />
                  </div>
                </div>

                {/* Slide 2 */}
                <div className="flex w-full shrink-0 flex-col items-center justify-center gap-6 p-6 md:p-10 md:min-h-130 md:flex-row">
                  <div>
                    <p className="text-orange-500 font-semibold text-lg lg:text-base">
                      Hurry up only few lefts!
                    </p>
                    <p className="text-3xl font-semibold lg:text-5xl lg:font-bold text-gray-800 mt-5">
                      Next-Level Gaming Starts Here - Discover PlayStation 5
                      Today!
                    </p>
                    <div className="mt-7 flex items-center justify-between">
                      <Link
                        to="/checkout"
                        className="inline-block w-35 rounded-2xl bg-orange-500 p-1 text-center font-bold text-white"
                      >
                        Shop Now
                      </Link>
                      <div className="flex items-center gap-2 lg:mr-65 font-bold mr-8">
                        <p>Explore Deals</p>
                        <svg
                          className="w-5"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          strokeWidth="1.5"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                          />
                        </svg>
                      </div>
                    </div>
                  </div>
                  <div className="order-first w-full max-w-md md:order-last">
                    <img
                      src={playstation}
                      alt="PlayStation"
                      className="w-full"
                    />
                  </div>
                </div>

                {/* Slide 3 */}
                <div className="flex w-full shrink-0 flex-col items-center justify-center gap-6 p-6 md:p-10 md:min-h-130 md:flex-row">
                  <div>
                    <p className="text-orange-500 font-semibold text-lg lg:text-base">
                      Exclusive Deal 40% Off
                    </p>
                    <p className="text-3xl font-semibold lg:text-5xl lg:font-bold text-gray-800 mt-5">
                      Power Meets Elegance - Apple MacBook Pro is Here for you!
                    </p>
                    <div className="mt-7 flex items-center justify-between">
                      <Link
                        to="/checkout"
                        className="inline-block w-35 rounded-2xl bg-orange-500 p-1 text-center font-bold text-white"
                      >
                        Order Now
                      </Link>
                      <div className="flex items-center gap-2 lg:mr-50 font-bold mr-13">
                        <p>Learn More</p>
                        <svg
                          className="w-5"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          strokeWidth="1.5"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                          />
                        </svg>
                      </div>
                    </div>
                  </div>
                  <div className="order-first w-full max-w-md md:order-last">
                    <img src={macbook} alt="MacBook" className="w-full" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="px-4">
            <div className="group mx-auto mt-8 w-full max-w-250">
              <div className="overflow-hidden rounded-2xl bg-[#ece9f2]">
                <div className="flex transition-transform duration-700 ease-in-out group-has-[#s2:checked]:-translate-x-full "></div>
              </div>

              <div className=" flex justify-center gap-3">
                <input
                  type="radio"
                  name="slide"
                  id="s1"
                  defaultChecked
                  aria-label="Slide 1"
                  className="h-2 w-2 cursor-pointer appearance-none rounded-full bg-gray-400 checked:bg-orange-500"
                />
                <input
                  type="radio"
                  name="slide"
                  id="s2"
                  aria-label="Slide 2"
                  className="h-2 w-2 cursor-pointer appearance-none rounded-full bg-gray-400 checked:bg-orange-500"
                />
                <input
                  type="radio"
                  name="slide"
                  id="s3"
                  aria-label="Slide 3"
                  className="h-2 w-2 cursor-pointer appearance-none rounded-full bg-gray-400 checked:bg-orange-500"
                />
              </div>
            </div>
          </div>

          <div>
            <h2 className="ml-8 lg:ml-75 mt-10 lg:mt-20 text-2xl font-bold text-gray-700">
              Popular Products
            </h2>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-[repeat(5,180px)] gap-8 mt-10 ml-2.5 mr-5 lg:ml-75">
              {Products.map((product) => (
                <div key={product.id} className="w-full min-w-0">
                  <div className="w-44 h-44  bg-[#ece9f2] rounded-md relative">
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

                  <Link
                    to={`/ProductDetails/${product.id}`}
                    className="block mt-2"
                  >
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
        </div>
        <div className="text-center">
          <Link
            to="/checkout"
            className="inline-block w-full max-w-40 py-3 text-gray-400 text-sm rounded-md border border-gray-400 mt-8"
          >
            See More
          </Link>
        </div>

        <div>
          <h3 className="mt-8 text-center font-semibold text-2xl text-gray-600">
            Featured Products
          </h3>
          <div className="w-26 h-px bg-orange-500 mt-1 mx-auto"></div>

          <div className="mx-5 lg:mx-auto mt-10 grid max-w-250 grid-cols-1 gap-6 px-4 md:grid-cols-3">
            {/* Card 1 */}
            <div className="group relative overflow-hidden rounded-xl">
              <img
                src={girlheadset}
                alt="Girl with headset"
                className="block w-full transition duration-300 group-hover:brightness-75"
              />
              <div className="absolute bottom-5 left-5 max-w-[70%] text-white transition duration-300 group-hover:-translate-y-1">
                <p className="text-lg font-semibold lg:text-xl">
                  Unparalleled Sound
                </p>
                <p className="mt-1 text-sm">
                  Experience crystal-clear audio with premium headphones.
                </p>
                <Link
                  to="/checkout"
                  className="mt-3 inline-flex items-center gap-1 rounded-xs bg-orange-600 py-2 pl-3 pr-2 text-sm"
                >
                  Buy Now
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
              </div>
            </div>

            {/* Card 2 */}
            <div className="group relative overflow-hidden rounded-xl">
              <img
                src={girlearphone}
                alt="Girl with earphones"
                className="block w-full transition duration-300 group-hover:brightness-75"
              />
              <div className="absolute bottom-5 left-5 max-w-[70%] text-white transition duration-300 group-hover:-translate-y-1">
                <p className="text-lg font-semibold lg:text-xl">
                  Stay Connected
                </p>
                <p className="mt-1 text-sm">
                  Compact and stylish earphones for every occasion.
                </p>
                <Link
                  to="/checkout"
                  className="mt-3 inline-flex items-center gap-1 rounded-xs bg-orange-600 py-2 pl-3 pr-2 text-sm"
                >
                  Buy Now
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
              </div>
            </div>

            {/* Card 3 */}
            <div className="group relative overflow-hidden rounded-xl">
              <img
                src={boylaptop}
                alt="Boy with laptop"
                className="block w-full transition duration-300 group-hover:brightness-75"
              />
              <div className="absolute bottom-5 left-5 max-w-[70%] text-white transition duration-300 group-hover:-translate-y-1">
                <p className="text-lg font-semibold lg:text-xl">
                  Power in Every Pixel
                </p>
                <p className="mt-1 text-sm">
                  Shop the latest laptops for work, gaming, and more.
                </p>
                <Link
                  to="/checkout"
                  className="mt-3 inline-flex items-center gap-1 rounded-xs bg-orange-600 py-2 pl-3 pr-2 text-sm"
                >
                  Buy Now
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
              </div>
            </div>
          </div>
        </div>

        <div className="px-7">
          <div className="flex flex-col md:flex-row items-center justify-between w-full max-w-5xl mx-auto mt-8 py-10 md:py-0 md:pl-16 bg-[#ece9f2] rounded-xl overflow-hidden">
            {/* JBL speaker */}
            <img
              src={jbl}
              alt="JBL speaker"
              className="w-44 md:w-56 shrink-0"
            />

            {/* Text */}
            <div className="flex flex-col items-center text-center px-4 py-6 md:py-0">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-700 max-w-72.5">
                Level Up Your Gaming Experience
              </h2>
              <p className="mt-3 max-w-85.75 text-sm font-semibold text-gray-600">
                From immersive sound to precise controls — everything you need
                to win
              </p>
              <button className="group mt-5 flex items-center gap-2 px-10 py-2.5 rounded-md bg-orange-600 text-white cursor-pointer">
                Buy Now
                <svg
                  className="w-6 group-hover:translate-x-1 duration-300"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                  />
                </svg>
              </button>
            </div>

            {/* Controller */}
            <img
              src={controller}
              alt="Game controller"
              className="w-48 md:w-72 shrink-0"
            />
          </div>
        </div>

        <div className="text-center mt-18">
          <h4 className="text-2xl lg:text-4xl lg:text-gray-700 font-semibold">
            Subscribe now & get 20% off
          </h4>
          <p className="mt-3 lg:text-gray-700 font-semibold">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry.
          </p>
          <div className="px-5 sm:px-7 md:px-0">
            <form className="mx-auto mt-5 flex items-center text-center w-full max-w-md md:max-w-2xl h-12 md:h-14 border border-gray-500/30 rounded-md">
              <input
                type="email"
                required
                placeholder="Enter your email id"
                className="flex-1 h-full px-3 text center bg-transparent outline-none text-gray-600 placeholder:text-gray-400"
              />
              <button
                type="submit"
                className="h-full px-6 lg:px-10 bg-orange-600 text-white rounded hover:bg-orange-700 transition"
              >
                Subscribe
              </button>
            </form>
          </div>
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
