AFRAME.registerComponent('manual-collision-open', {
                init: function() {
                    this.otherEntity = null;
                    this.collisionThreshold = 1; // Adjust based on object sizes

                    // Find the other collidable entity
                    const scene = document.querySelector('a-scene');
                    const entities = scene.querySelectorAll('[manual-collision-open]');
                    for (let entity of entities) {
                        if (entity !== this.el) {
                            this.otherEntity = entity;
                            break;
                        }
                    }
                },
                tick: function() {
                    if (!this.otherEntity) return;

                    const myPosition = this.el.object3D.position;
                    const otherPosition = this.otherEntity.object3D.position;

                    // Calculate distance between objects
                    const distance = Math.sqrt(
                        Math.pow(myPosition.x - otherPosition.x, 2) +
                        Math.pow(myPosition.y - otherPosition.y, 2) +
                        Math.pow(myPosition.z - otherPosition.z, 2)
                    );

                    // Check for collision
                    if (distance < this.collisionThreshold) {
                        this.el.emit("open")
                    }
                }
            });

AFRAME.registerComponent('manual-collision-close', {
                init: function() {
                    this.otherEntity = null;
                    this.collisionThreshold = 1; // Adjust based on object sizes

                    // Find the other collidable entity
                    const scene = document.querySelector('a-scene');
                    const entities = scene.querySelectorAll('[manual-collision-close]');
                    for (let entity of entities) {
                        if (entity !== this.el) {
                            this.otherEntity = entity;
                            break;
                        }
                    }
                },
                tick: function() {
                    if (!this.otherEntity) return;

                    const myPosition = this.el.object3D.position;
                    const otherPosition = this.otherEntity.object3D.position;

                    // Calculate distance between objects
                    const distance = Math.sqrt(
                        Math.pow(myPosition.x - otherPosition.x, 2) +
                        Math.pow(myPosition.y - otherPosition.y, 2) +
                        Math.pow(myPosition.z - otherPosition.z, 2)
                    );

                    // Check for collision
                    if (distance < this.collisionThreshold) {
                        this.el.emit("close")
                    }
                }
            });


let hitted = false

const Linker_poortje = document.querySelector("#linker_poortje");
const Rechter_poortje = document.querySelector("#rechter_poortje");


document.addEventListener("open", () =>{
  if (!hitted){
    hitted = true
    Linker_poortje.setAttribute("rotation", "0 90 0")
    Linker_poortje.setAttribute("position", "33.88 0 4.4")
    Rechter_poortje.setAttribute("rotation", "0 -90 0")
    Rechter_poortje.setAttribute("position", "-3 0 -41")
    
    console.log("opened gate")
  }
})

document.addEventListener("close", () =>{
  if (hitted){
    hitted = false
    Linker_poortje.setAttribute("rotation", "0 0 0")
    Linker_poortje.setAttribute("position", "0 0 0")
    Rechter_poortje.setAttribute("rotation", "0 0 0")
    Rechter_poortje.setAttribute("position", "0 0 0")
    
    console.log("closed gate")
  }
})


AFRAME.registerComponent('manual-collision-kassa', {
                init: function() {
                    this.otherEntity = null;
                    this.collisionThreshold = 2; // Adjust based on object sizes

                    // Find the other collidable entity
                    const scene = document.querySelector('a-scene');
                    const entities = scene.querySelectorAll('[manual-collision-kassa]');
                    for (let entity of entities) {
                        if (entity !== this.el) {
                            this.otherEntity = entity;
                            break;
                        }
                    }
                },
                tick: function() {
                    if (!this.otherEntity) return;

                    const myPosition = this.el.object3D.position;
                    const otherPosition = this.otherEntity.object3D.position;

                    // Calculate distance between objects
                    const distance = Math.sqrt(
                        Math.pow(myPosition.x - otherPosition.x, 2) +
                        Math.pow(myPosition.y - otherPosition.y, 2) +
                        Math.pow(myPosition.z - otherPosition.z, 2)
                    );

                    // Check for collision
                    if (distance < this.collisionThreshold) {
                        this.el.emit("kassa")
                    }
                }
            });
const kassa = document.querySelector("#collidable-kassa");

document.addEventListener("done", () =>{
  kassa.setAttribute("animation", "property: opacity; from:0.2; to:0.75; dur:1000; loop:true; easing:linear")

})



document.addEventListener("kassa", () =>{
  console.log("finished game")

})





