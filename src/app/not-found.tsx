import React from "react";
import Link from "next/link";
import Image from "next/image";
import Button from "@/components/Button";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-4">
      <div className="max-w-4xl mx-auto text-center">
        {/* 404 Image */}
        <div className="mb-8 lg:mb-12">
          <div className="relative w-full max-w-md mx-auto h-64 lg:h-80">
            <Image
              src="/image/Page-Not-Found-3--Streamline-Milano.png"
              alt="404 Not Found"
              fill
              className="object-contain"
              priority
            />
          </div>
        </div>

        {/* Content */}
        <div className="space-y-6">
          <h1 className="text-6xl lg:text-8xl font-bold text-gray-900">
            404
          </h1>
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">
            Page Not Found
          </h2>
          <p className="text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto">
            Oops! The page you're looking for doesn't exist. It might have been moved, deleted, or the URL might be incorrect.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-6">
            <Link href="/">
              <Button text="GO BACK HOME" />
            </Link>
            <Link href="/contact">
              <Button text="CONTACT US" variant="white" circleBgColor="black" arrowColor="white" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
