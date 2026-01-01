import React from "react";

export default function ModalContent({ country, closeModal }) {
  return (
    <div
      onClick={closeModal}
      className="fixed z-10 top-0 left-0 w-full h-full bg-gray-800/95 flex justify-center items-center"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="min-w-[500px] relative rounded p-7 bg-gray-50"
      >
        <button
          onClick={closeModal}
          className="absolute top-2 right-1 w-8 h-8 flex items-center justify-center text-sm bg-red-600 text-white hover:bg-red-700 py-1 px-3 rounded"
        >
          X
        </button>
        <h2 className="text-2xl mb-4">{country.name.common}'s information</h2>
        <p className="text-lg mb-2">
          <span className="font-semi-bold">
            Languages(s) :{" "}
            {Object.entries(country.languages).map(
              ([key, value]) => value + " "
            )}{" "}
          </span>
        </p>
        <p className="text-lg mb-2">
          <span className="font-semibold">
            Capital <span> : {country.capital[0]}</span>
          </span>
        </p>
        <p className="text-lg mb-2">
          <span className="font-semibold">
            Population <span> : {country.population}</span>
          </span>
        </p>
      </div>
    </div>
  );
}
