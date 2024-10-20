document.addEventListener("DOMContentLoaded", () => {
  // Function to create and append boxes
  function createBoxes(containerId, count, color) {
    const container = document.querySelector(containerId); // Get the scene element

    for (let i = 0; i < count; i++) {
      const box = document.createElement("a-box"); // Create a new box element
      box.setAttribute("position", `${i * -0.25} 0 0`); // Set position, spacing the boxes
      box.setAttribute("width", "0.225");
      box.setAttribute("height", ".5");
      box.setAttribute("depth", "0.15");
      box.setAttribute("color", color);
      box.setAttribute("grabbable", ""); // Add grabbable attribute
      box.setAttribute("opacity", "0.5");
      box.setAttribute("grab-listener")

      // Append the box to the scene
      container.appendChild(box);
    }
  }
  function createCylinder(containerId, count, color) {
    const container = document.querySelector(containerId); // Get the scene element

    for (let i = 0; i < count; i++) {
      const box = document.createElement("a-cylinder"); // Create a new box element
      box.setAttribute("position", `${i * -0.15} 0 0`); // Set position, spacing the boxes
      box.setAttribute("radius", "0.05");
      box.setAttribute("height", "0.45");
      box.setAttribute("color", color);
      box.setAttribute("grabbable", ""); //a Add grabbable attribute
      box.setAttribute("opacity", "0.5");
      box.setAttribute("grab-listener")
      

      // Append the box to the scene
      container.appendChild(box);
    }
  }
  //donkergroene schap
  {
    // Boven
    createBoxes("#groene-pakken", 13, "red");
    createBoxes("#oranje-pakken", 12, "purple");
    createBoxes("#roze-pakken", 9, "blue");

    // onder
    createCylinder("#oranje-flessen", 9, "pink");
    createCylinder("#blauwe-flessen1", 9, "magenta");
    createCylinder("#roze-flessen", 9, "green");
    createCylinder("#oranje-flessen2", 9, "cyan");
    createCylinder("#blauwe-flessen2", 21, "pink");
  }
  // limoengroene schap
  {
    createCylinder("#groene-flessen1", 8, "purple");
    createCylinder("#paars-flessen1", 12, "red");
    createCylinder("#roze-flessen1", 11, "pink");
    createCylinder("#paars-flessen2", 12, "blue");
    createCylinder("#groene-flessen2", 15, "green");

    createCylinder("#gele-flessen1", 15, "purple");
    createCylinder("#paarse-flessen3", 12, "red");
    createCylinder("#roze-flessen2", 11, "pink");
    createCylinder("#paarse-flessen4", 12, "blue");
    createCylinder("#groene-flessen3", 8, "green");
  }
});
/*






*/
