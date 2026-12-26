import React from "react";

// IN THIS CASE Don't USE AT BOTTOM export default ProductCard;Instead Use import {ProductCard} form ./componenets/ProductCard.jsx:-
// export const Category = (props) => {
// console.log(props);

// IN THIS CASE USE AT BOTTOM export default ProductCard;:-

// const ProductCard = (props) => {
//   return <div>ProductCard</div>;
// };

// Without Destructuring:-
// export const ProductCard = ({ data }) => {
//     const inStock = availableStock > 0;

// Destructuring -2nd WAY
//   Destructuring Sir way-Advanced JavaScript-Sir Way Too
export const ProductCard = ({
  data: { title, description, price, availableStock },
}) => {
  const inStock = availableStock > 0;

//   Curly Braces Pack them again into an object
//   console.log({ title, description, price, availableStock });

// Destructured Form
  console.log( title, description, price, availableStock );
  
//   Log in with each label

// console.log("Title:", title);
// console.log("Description:", description);
// console.log("Price:", price);
// console.log("Stock:", availableStock);


  //   Destructuring -1st Way
  // const { title, description, price, availableStock } = data;
  //   const inStock = data.availableStock > 0;

  return (
    <div className="max-w-sm w-full bg-white border border-gray-200 rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden m-4">
      {/* Top Visual / Placeholder Banner */}
      <div className="h-44 bg-gradient-to-br from-slate-900 to-slate-700 flex items-center justify-center">
        <span className="text-white/80 text-sm font-medium tracking-wider uppercase">
          Product Preview
        </span>
      </div>

      {/* Card Body */}
      <div className="p-6">
        {/* Title & Stock Badge */}
        <div className="flex items-start justify-between gap-2 mb-2">
          <h2 className="text-xl font-bold text-gray-900 leading-tight">
            {title}
          </h2>
          <span
            className={`shrink-0 px-2.5 py-0.5 text-xs font-semibold rounded-full ${
              inStock
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {inStock ? `${availableStock} in stock` : "Out of stock"}
          </span>
        </div>

        {/* Description */}
        <p className="text-sm text-gray-600 mb-5 leading-relaxed">
          {description}
        </p>

        {/* Price & Action Button */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <span className="text-2xl font-extrabold text-gray-900">{price}</span>
          <button
            disabled={!inStock}
            className={`px-4 py-2 text-sm font-semibold rounded-lg transition-colors duration-200 ${
              inStock
                ? "bg-blue-600 hover:bg-blue-700 text-white cursor-pointer"
                : "bg-gray-300 text-gray-500 cursor-not-allowed"
            }`}
          >
            {inStock ? "Add to Cart" : "Unavailable"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;




// Option 1: Log the destructured fields (Keep your parameter as-is)
// Wrap the variables in { } to log them together as a readable object:

// export const ProductCard = ({
//   data: { title, description, price, availableStock },
// }) => {
//   const inStock = availableStock > 0;
//   console.log({ title, description, price, availableStock });


// Option 2: Log data directly (Destructure inside the body)
// If you want console.log(data) to work, take { data } in the parameter first, then unpack its fields on the next line:

// export const ProductCard = ({ data }) => {
//   console.log(data);
//   const { title, description, price, availableStock } = data;
//   const inStock = availableStock > 0;
