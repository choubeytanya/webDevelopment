import React from "react";

function CreateElement() {
  return React.createElement("h1", { className: "title" }, "This comes from CreateElement Component");
}

export default CreateElement;
