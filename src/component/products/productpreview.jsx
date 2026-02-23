import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

export const ProductCardNew = ({ product }) => {
    const findTheId = () =>{
        console.log('/product-display/' + product.id)
    } 
  return (
    <Link to={'/product-display/' + product.id} className="bg-white rounded-xl shadow-sm hover:shadow-lg transition duration-300 overflow-hidden group flex flex-col">
      
      {/* Image */}
      <div className="relative">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="w-full h-40 object-cover group-hover:scale-105 transition duration-300"
        />

{/* Condition rendering.... */}
        {product.discountPercentage && (
          <span className="absolute top-2 left-2 bg-red-500 text-white text-[10px] px-2 py-0.5 rounded-full">
            -{Math.round(product.discountPercentage)}%
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-3 flex flex-col flex-grow">
        <p className="text-xs text-gray-500 truncate">
          {product.category}
        </p>

        <h2 className="text-sm font-semibold text-gray-800 truncate">
          {product.title}
        </h2>

        <div className="flex items-center text-xs text-yellow-500 mt-1">
          ⭐ {product.rating}
        </div>

        <div className="flex justify-between items-center mt-auto pt-2">
          <span className="text-base font-bold text-gray-900">
            ₹{product.price}
          </span>

          <button onClick={findTheId} className="bg-black text-white text-xs px-3 py-1.5 rounded-md hover:bg-gray-800 transition">
            Add
          </button>
        </div>
      </div>
    </Link>
  );
};

export const ProductPreviewNew = () => {

  const params = useParams();
  const [product,setProducts] = useState({})
  const getProductById = async() =>{
    await axios.get(`https://dummyjson.com/products/${params.id}`).then((res)=>{
      console.log(res.data)
      setProducts(res.data)
    })
  }
  
  const [activeImage, setActiveImage] = useState(
    product.images?.[0] || product.thumbnail
  );

  useEffect(()=>{
    getProductById()
  },[params?.id])

  useEffect(()=>{
    setActiveImage(product.images?.[0] || product.thumbnail)
  },[product])


  
  

  const discountedPrice = product.discountPercentage
    ? (
        product.price -
        (product.price * product.discountPercentage) / 100
      ).toFixed(0)
    : product.price;
    

    console.log("activeImage" + activeImage)

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="grid grid-cols-2 gap-10">
                <div>
          <div className="bg-white rounded-xl shadow-sm p-4">
            <img
              src={activeImage}
              alt={product.title}
              className="w-full h-96 object-contain"
            />
          </div>

          <div className="flex gap-3 mt-4">
            {product.images?.map((img, index) => (
              <img
                key={index}
                src={img}
                alt="thumb"
                onClick={() => setActiveImage(img)}
                className={`w-20 h-20 object-cover rounded-lg cursor-pointer border ${
                  activeImage === img
                    ? "border-black"
                    : "border-gray-200"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="flex flex-col">
          <p className="text-sm text-gray-500 mb-2">
            {product.category}
          </p>

          <h1 className="text-3xl font-semibold mb-4">
            {product.title}
          </h1>

          <div className="flex items-center mb-4 text-yellow-500">
             {product.rating}
            <span className="text-gray-500 text-sm ml-2">
              (124 reviews)
            </span>
          </div>

          <div className="mb-6">
            {product.discountPercentage ? (
              <>
                <span className="text-3xl font-bold text-black">
                  ₹{discountedPrice}
                </span>
                <span className="text-lg text-gray-400 line-through ml-3">
                  ₹{product.price}
                </span>
                <span className="ml-3 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                  -{Math.round(product.discountPercentage)}%
                </span>
              </>
            ) : (
              <span className="text-3xl font-bold">
                ₹{product.price}
              </span>
            )}
          </div>

          <p className="text-gray-600 mb-8">
            {product.description}
          </p>

          <div className="flex gap-4">
            <button className="bg-black text-white px-8 py-3 rounded-lg hover:bg-gray-800 transition">
              Add to Cart
            </button>

            <button className="border border-black px-8 py-3 rounded-lg hover:bg-gray-100 transition">
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};