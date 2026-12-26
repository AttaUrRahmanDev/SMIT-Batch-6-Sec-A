import React from "react";

const Welcome = ({ name, message }) => {
    console.log(name);
    
  return (
    <div>
      Welcome {name}. {message}
    </div>
  );
};

export default Welcome;
