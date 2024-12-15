let items = ["#F4B400", "#64B5F6"];
let GAME_DONE = false;

AFRAME.registerComponent("thumbstick-logging", {
  init: function () {
    this.el.addEventListener("thumbstickmoved", this.logThumbstick);
    const cameraRig = document.querySelector("#rig");
    console.log(cameraRig);
  },
  logThumbstick: function (evt) {
    if (evt.detail.x < -0.95) {
      console.log("LEFT");
    }
    if (evt.detail.x > 0.95) {
      console.log("RIGHT");
    }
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
      } else {
        console.log("wrong product");
      }

      console.log(`${items.length} items remaining`);

      if (items.length == 0) {
        console.log("all items are grabbed");
        if (!GAME_DONE) {
          this.el.emit("done");
          GAME_DONE = true;
        }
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
