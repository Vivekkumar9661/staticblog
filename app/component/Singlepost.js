"use client";

import React from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

const SinglePost = ({ data }) => {
  const router = useRouter();
  return (
    <div className="border-0 md:border-2 my-6 px-4 py-6 mx-3 bg-white shadow-md rounded-md">
      <div className="text-center">
        <h1 className="text-4xl font-bold border-b-4 border-red-600 pb-1 mb-2">
          {data.title}
        </h1>
        <h2 className="text-xl font-semibold border-b-2 border-dotted pb-1">
          {data.titletwo}
        </h2>
      </div>

      <div className="flex flex-col lg:flex-row mt-8 gap-6">
        <div className="flex flex-col lg:flex-row gap-6 w-full lg:w-3/4">
          <div className="lg:w-1/2">
            <p className="text-2xl font-bold leading-tight hover:text-blue-500 cursor-pointer">
              {data.titlethree}
            </p>
            <p className="py-4 text-justify text-gray-700 text-sm leading-relaxed">
              {data.time}
            </p>
            <p className="py-4 text-justify text-gray-700 text-sm leading-relaxed">
              {data.description}
            </p>

            {/* ✅ Read More Button */}
            <button
              onClick={() => router.push("/news")}
              className="mt-4 px-5 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition cursor-pointer"
            >
              Read More
            </button>
          </div>

          {/* Main Image */}
          <div
            onClick={() => router.push("/news")}
            className="lg:w-1/2 cursor-pointer hover:opacity-90 transition"
          >
            <Image
              src={data.image}
              alt={data.title}
              width={400}
              height={250}
              className="rounded-md shadow-sm w-full object-cover"
            />
          </div>
        </div>

        {/* Secondary Image */}
        <div className="relative w-full lg:w-1/4">
          <Image
            src={data.imagetwo}
            alt="Secondary Visual"
            width={400}
            height={250}
            className="w-full h-full object-cover rounded-md"
          />
          <div className="absolute top-2 right-2 flex gap-2">
            <span className="p-1 rounded-full border border-blue-400 text-blue-500 bg-white text-sm shadow-sm">
              ℹ️
            </span>
            <span className="p-1 rounded-full border border-blue-400 text-blue-500 bg-white text-sm shadow-sm">
              ❌
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SinglePost;
