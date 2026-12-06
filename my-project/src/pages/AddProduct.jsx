import upload from "../assets/upload_area.webp";

export function AddProduct() {
  return (
    <div className="">
      <h1 className="font-normal">Product Image</h1>
      <div className="grid max-w-md grid-cols-4 gap-2">
        <label className="cursor-pointer">
          <input type="file" accept="image/*" className="hidden" />
          <img
            src={upload}
            alt="Upload"
            className="block h-24 w-24 object-contain"
          />
        </label>

        <label className="cursor-pointer">
          <input type="file" accept="image/*" className="hidden" />
          <img
            src={upload}
            alt="Upload"
            className="block h-24 w-24 object-contain"
          />
        </label>

        <label className="cursor-pointer">
          <input type="file" accept="image/*" className="hidden" />
          <img
            src={upload}
            alt="Upload"
            className="block h-24 w-24 object-contain"
          />
        </label>

        <label className="cursor-pointer">
          <input type="file" accept="image/*" className="hidden" />
          <img
            src={upload}
            alt="Upload"
            className="block h-24 w-24 object-contain"
          />
        </label>
      </div>

      <div>
        <p>Product Name</p>
        <input
          type="text"
          placeholder="Type here"
          className="font-semibold w-full max-w-xl rounded-md border border-gray-300 px-3 py-4 outline-none transition focus:border-gray-500 not-placeholder-shown:border-gray-500 shadow-sm"
        />
      </div>

      <div className="mt-6">
        <p>Product Description</p>
        <input
          type="text"
          placeholder="Type here"
          className="font-semibold w-full max-w-xl h-40 rounded-md border border-gray-300 pb-24 pl-3 outline-none transition focus:border-gray-500 not-placeholder-shown:border-gray-500 shadow-sm"
        />
      </div>

      <div className="flex flex-row mt-6 gap-8">
        <div>
          <p>Category</p>
          <select
            id="category"
            className="mt-2 w-40 rounded-md border border-gray-300 py-3.5 px-2 bg-gray-100 outline-none"
          >
            <option>Earphone</option>
            <option>Headphone</option>
            <option>Watch</option>
            <option>Smartphone</option>
            <option>Laptop</option>
            <option>Camera</option>
            <option>Accessories</option>
          </select>
        </div>

        <div>
          <p className="mb-2">Product Price</p>
          <input
            type="text"
            placeholder="0"
            className="w-40 rounded-md border py-3.5 px-2 border-gray-300 outline-none transition focus:border-gray-500 not-placeholder-shown:border-gray-500"
          />
        </div>

        <div>
          <p className="mb-2">Offer Price</p>
          <input
            type="text"
            placeholder="0"
            className="w-40 rounded-md border py-3.5 px-2 border-gray-300 outline-none transition focus:border-gray-500 not-placeholder-shown:border-gray-500"
          />
        </div>
      </div>
      <button className="w-24 py-2 bg-orange-600 mt-6 text-white font-bold rounded-lg">
        ADD
      </button>
    </div>
  );
}
