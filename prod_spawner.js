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
      box.setAttribute("color", `#${color}`);
      box.setAttribute("grabbable", ""); // Add grabbable attribute
      box.setAttribute("opacity", "0");
      box.setAttribute("log-held-item", "")
      box.setAttribute("class", "pakken")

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
      box.setAttribute("color", `#${color}`);
      box.setAttribute("grabbable", ""); //a Add grabbable attribute
      box.setAttribute("opacity", "0"); // 0 = invisible
      box.setAttribute("log-held-item", "")
      box.setAttribute("class", "pakken")
      

      // Append the box to the scene
      container.appendChild(box);
    }
  }
  //donkergroene schap
  {
    // Boven
    createBoxes("#groene-pakken", 13, "F28B82");
    createBoxes("#oranje-pakken", 12, "A7C7E7");
    createBoxes("#roze-pakken", 9, "FFD966");

    // onder
    createCylinder("#oranje-flessen", 9, "6AAB9C");
    createCylinder("#blauwe-flessen1", 9, "E57373");
    createCylinder("#roze-flessen", 9, "B39DDB");
    createCylinder("#oranje-flessen2", 9, "81C784");
    createCylinder("#blauwe-flessen2", 21, "FF8A65");
  }
  // limoengroene schap
  {
    createCylinder("#groene-flessen1", 8, "F4B400");
    createCylinder("#paars-flessen1", 12, "64B5F6");
    createCylinder("#roze-flessen1", 11, "DCE775");
    createCylinder("#paars-flessen2", 12, "BA68C8");
    createCylinder("#groene-flessen2", 15, "FF7043");

    createCylinder("#gele-flessen1", 15, "4DD0E1");
    createCylinder("#paarse-flessen3", 12, "FFF176");
    createCylinder("#roze-flessen2", 11, "FFB74D");
    createCylinder("#paarse-flessen4", 12, "AED581");
    createCylinder("#groene-flessen3", 8, "7986CB");
  }
});
/*






*/
