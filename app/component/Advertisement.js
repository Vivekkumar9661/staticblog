"use client";
import React from "react";
import coke from "../assect/image/coke.avif";
import Image from "next/image";

const Advertisement = () => {
  return (
    <div className="relative w-full max-w-xl mx-auto">
      {/* Image with overlayed icons */}
      <Image src={coke} alt="Product" className="w-full h-36 " priority />

      {/* Symbols on top-right of the image */}
      <div className="absolute top-2 right-2 flex gap-2">
        <span className="p-1 rounded-full border border-blue-400 text-blue-500 bg-white text-sm">
          ℹ️
        </span>
        <span className="p-1 rounded-full border border-blue-400 text-blue-500 bg-white text-sm">
          ❌
        </span>
      </div>
    </div>
  );
};

export default Advertisement;
