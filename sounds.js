document.addEventListener("DOMContentLoaded", () => { // as soon as page loads
  const cameraElement = document.getElementById("camera");
  
  function setCameraSound(event, src) {
    cameraElement.setAttribute("sound", `src: ${src}; on: ${event}`);
 }  
  
  
  
  document.addEventListener("done", () => {
    setCameraSound("");
  });
  
  
});