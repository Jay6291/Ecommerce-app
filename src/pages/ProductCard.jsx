function ProductCard({ product }) {
  const { images, brand, name, price, oldPrice, discount } = product;
  const [activeImg, setActiveImg] = useState(0);

  return (
    <div className="bg-white border rounded-lg overflow-hidden group">
      {/* IMAGE */}
      <div className="aspect-[3/4] overflow-hidden">
        <img
          src={images[activeImg]}
          className="w-full h-full object-cover group-hover:scale-105 transition"
        />
      </div>

      {/* THUMBNAILS */}
      <div className="flex gap-1 px-2 py-2">
        {images.map((img, i) => (
          <img
            key={i}
            src={img}
            onClick={() => setActiveImg(i)}
            className={`w-10 h-10 object-cover border rounded cursor-pointer
              ${activeImg === i ? "border-black" : "border-gray-200"}`}
          />
        ))}
      </div>

      {/* DETAILS */}
      <div className="p-3">
        <h3 className="font-bold text-sm">{brand}</h3>
        <p className="text-gray-500 text-xs">{name}</p>

        <div className="flex gap-2 mt-2">
          <span className="font-bold">{price}</span>
          <span className="line-through text-gray-400 text-xs">{oldPrice}</span>
          <span className="text-red-500 text-xs">{discount}</span>
        </div>

        <button className="mt-3 w-full bg-black text-white py-2 rounded-md flex items-center justify-center gap-2">
          <FiShoppingCart />
          Add to Cart
        </button>
      </div>
    </div>
  );
}
