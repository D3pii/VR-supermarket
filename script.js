AFRAME.registerComponent("log-held-item", {
  init: function () {
    const items = ["F28B82", "6AAB9C", "F4B400", "4DD0E1"]
    function play() {
      var audio = new Audio(
        "https://cdn.glitch.global/aaf1129f-e2d7-4e28-8f0a-900e0dc19edf/correct.webm?v=1729461116184"
      );
      audio.play();
    }
    this.el.addEventListener("grab-start", (evt) => {
      var color = evt.detail.target.components.material.attrValue.color
      console.log("Holding item:", color);
      
      if (items.includes(color)){
        console.log("Product should be grabbed")
        items = items.filter(item => item !== color)
        console.log(items)
      }
      else {
        console.log("wrong product")
      }
      
    });
  },
});

AFRAME.registerComponent("log-camera-position", {
  init: function () {
    var self = this;
    window.addEventListener("keydown", function (event) {
      if (event.key === "[") {
        var position = self.el.getAttribute("position");
        console.log("Camera position:", position.x, position.y, position.z);
      }
      if (event.key === "]") {
        self.el.setAttribute("wasd-controls", "acceleration: 75");
      }
    });

    window.addEventListener("keyup", function (event) {
      if (event.key === "]") {
        self.el.setAttribute("wasd-controls", "acceleration: 250");
      }
    });
  },
});
