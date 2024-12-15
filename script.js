let items = ["#F4B400", "#64B5F6"];
let itemsCopy = [...items];
let GAME_DONE = false;
console.log(itemsCopy);

function playAudio(url) {
  const audio = new Audio(url);
  audio.play();
}
function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

AFRAME.registerComponent("thumbstick-rotating", {
  init: function () {
    this.el.addEventListener("thumbstickmoved", this.logThumbstick);
  },
  logThumbstick: function (evt) {
    const cameraRig = document.querySelector("#rig");
    cameraRig.object3D.rotation.y -= evt.detail.x * 0.05;
  },
});

AFRAME.registerComponent("log-held-item", {
  init: function () {
    this.el.addEventListener("grab-start", (evt) => {
      var color = evt.detail.target.components.material.attrValue.color;
      console.log("Holding item:", color);

      if (GAME_DONE) {
        return; // hierdoor kan je nog meer producten pakken zonder dat je te veel geluid in je oren krijgt
      }

      if (itemsCopy.includes(color)) {
        console.log("Product should be grabbed");
        itemsCopy = itemsCopy.filter((item) => item !== color);
        playAudio(
          "https://cdn.glitch.global/aaf1129f-e2d7-4e28-8f0a-900e0dc19edf/notification-beep-229154.mp3?v=1734273991259"
        );
      } else {
        console.log("wrong product");
      }

      console.log(`${itemsCopy.length} items remaining`);

      if (itemsCopy.length == 0) {
        console.log("all items are grabbed");

        if (GAME_DONE) return;

        console.log("emitted done");
        this.el.emit("done");
        sleep(5000);
        playAudio(
          "https://cdn.glitch.global/aaf1129f-e2d7-4e28-8f0a-900e0dc19edf/correct.webm?v=1729461116184"
        );
        GAME_DONE = true;
      }
    });
  },
});

// nice to have addons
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
