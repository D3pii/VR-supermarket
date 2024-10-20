AFRAME.registerComponent('log-held-item', {
  init: function () {
    this.el.addEventListener('grab-start', (evt) => {
      console.log('Holding item:', evt.detail.target.components.material.attrValue.color);
    });
  }
});
AFRAME.registerComponent("log-camera-position", {
        init: function () {
          var self = this;
          window.addEventListener("keydown", function (event) {
            if (event.key === "[") {
              var position = self.el.getAttribute("position");
              console.log(
                "Camera position:",
                position.x,
                position.y,
                position.z
              );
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
      