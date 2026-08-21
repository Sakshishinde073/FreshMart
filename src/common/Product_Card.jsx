import { Link } from "react-router-dom";

function Product_Card(props) {
  return (
    <Link to={`/Product_Det/${props.data.product_tbl_id}`}>
      <div
        className="bg-white rounded-3xl shadow-md overflow-hidden 
                    hover:shadow-2xl hover:-translate-y-1 
                    transition duration-300 border border-gray-100"
      >
        {/* Image */}
        <div className="h-56 bg-green-50 flex items-center justify-center">
          <img
            src={props.data.product_img}
            alt={props.data.product_name}
            className="h-full w-full object-cover"
          />
        </div>

        {/* Content */}
        <div className="p-5">
          {/* Product Name */}
          <h2 className="text-2xl font-bold text-green-800">
            {props.data.product_name}
          </h2>

          {/* Description */}
          <p className="text-gray-500 text-sm mt-2 line-clamp-2">
            {props.data.details}
          </p>

          {/* Price + Stock */}
          <div className="flex justify-between items-center mt-5">
            <h3 className="text-2xl font-extrabold text-green-600">
              ₹{props.data.price}
            </h3>

            <span
              className="bg-green-100 text-green-700 
                           text-xs font-semibold 
                           px-3 py-1 rounded-full"
            >
              Available
            </span>
          </div>

          {/* Buttons */}
          <div className="flex gap-3 mt-5">
            <button
              className="
            flex-1 
            bg-green-600 
            text-white 
            py-2.5 
            rounded-xl 
            font-semibold
            hover:bg-green-700
            transition
            shadow-md"
            >
              🛒 View Details
            </button>

            <button
              className="
            w-12 
            border-2 
            border-pink-200 
            rounded-xl 
            text-pink-500 
            text-xl
            hover:bg-pink-50
            transition"
            >
              ♥
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default Product_Card;
