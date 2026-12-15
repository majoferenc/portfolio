"use client";
import React from "react";

export default function FullScreenLoading() {
  return (
    <div className="bg-primary-600 fixed inset-0 z-50 flex items-center justify-center">
      <span className="text-primary-200 flex items-center text-3xl font-bold">
        Loading
        <span className="ml-2 flex">
          <span className="animate-bounce [animation-delay:0ms]">.</span>
          <span className="animate-bounce [animation-delay:200ms]">.</span>
          <span className="animate-bounce [animation-delay:400ms]">.</span>
        </span>
      </span>
    </div>
  );
}
