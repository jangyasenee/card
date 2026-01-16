"use client";

import Image from "next/image";
import background from "@/public/images/HeadPhone 1.jpg";
import { useState } from "react";
import { Heart } from "lucide-react";

export default function Card() {
  const [like, setLike] = useState<boolean>(false);
  const [cart, setCart] = useState<boolean>(false);
  const [showMore, setShowMore] = useState<boolean>(false);

  const handleLike = () => {
    if (like) {
      setLike(false);
    } else {
      setLike(true);
    }
  };

  const handleCart = () => {
    if (cart) {
      setCart(false);
    } else {
      setCart(true);
    }
  };

  const handleParagraph = () => {
    if (showMore) {
      setShowMore(false);
    } else {
      setShowMore(true);
    }
  };

  return (
    <div className="min-h-screen bg-gray-200 flex items-center justify-center px-4">
      <div className="group bg-white w-full max-w-md rounded-2xl shadow-2xl p-5 space-y-4">
        <div className="relative w-full h-60 rounded-2xl">
          <Image
            src={background}
            alt="headphone-image"
            className="object-cover h-full w-full rounded-2xl group-hover:scale-95 transition-all duration-100 ease-in-out"
          />
        </div>

        <h3 className="text-2xl font-semibold group-hover:text-blue-500">Premium Headphones</h3>
        <p className="text-gray-500 text-md">
          {showMore
            ? "Experience crystal clear sound with deep bass and noise cancellation. Perfect for travel, gaming, and daily use."
            : "Experience crystal clear sound with deep bass..."}
        </p>

        <button
          onClick={handleParagraph}
          className="text-sky-500 text-lg font-medium cursor-pointer"
        >
          {showMore ? "Show less" : "Show more"}
        </button>

        <div className="flex items-center justify-between pt-2">
          <button onClick={handleLike} className="flex items-center gap-2">
            <Heart
              className={`w-6 h-6 cursor-pointer ${
                like ? "text-red-600 fill-red-600" : ""
              }`}
            />
            <span className="text-gray-600">{like ? "Liked" : "Like"}</span>
          </button>

          <button
            onClick={handleCart}
            className={`px-5 py-2 cursor-pointer rounded-lg text-white font-medium transition-colors duration-300
              ${cart ? "bg-green-500 " : "bg-black group-hover:bg-red-500"}
            `}
          >
            {cart ? "Added" : "Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  );
}
