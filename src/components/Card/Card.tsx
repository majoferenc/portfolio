"use client";

import React from "react";

type CardProps = {
  h1Text: string;
  mainText: string;
  bonusText: string;
  additionalClasses: string;
};

export function Card({
  h1Text,
  mainText,
  bonusText,
  additionalClasses,
}: CardProps) {
  return (
    <div>
      <div className={`w-20 bg-red-600 p-40 ${additionalClasses}`} />
      <div className="absolute bottom-0 z-30 m-6 mb-28 md:ml-40">
        <h1 className="mt-2 w-64 text-3xl leading-8 font-semibold text-white underline">
          {h1Text}
        </h1>
        <p className="mt-4 text-base leading-4 font-medium text-white">
          {mainText}
        </p>
        <p className="text-sm leading-none text-white">{bonusText}</p>
      </div>
    </div>
  );
}

export default Card;
