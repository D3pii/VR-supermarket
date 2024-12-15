let items = ["#F4B400", "#64B5F6"];





function play() {
  var audio = new Audio(
    "https://cdn.glitch.global/aaf1129f-e2d7-4e28-8f0a-900e0dc19edf/correct.webm?v=1729461116184"
  );
  audio.play();
}

AFRAME.registerComponent("done-sound", {
  init: function () {
    this.el.addEventListener(function (event) {
      this.el.setAttribute("sound", "src: #sound_effect")
    });
  },
});

AFRAME.registerComponent("log-held-item", {
  init: function () {
    this.el.addEventListener("grab-start", (evt) => {
      
      var color = evt.detail.target.components.material.attrValue.color;
      console.log("Holding item:", color);

      if (items.includes(color)) {
        console.log("Product should be grabbed");
        items = items.filter((item) => item !== color);
        this.el.emit("correct_item");
      } else {
        console.log("wrong product");
      }
      
      console.log(`${items.length} items remaining`);
      
      if (items.length == 0) {
        console.log("all items are grabbed");
        play();
        this.el.emit("done");
        return;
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
