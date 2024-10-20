AFRAME.registerComponent('log-held-item', {
  init: function () {
    this.el.addEventListener('grab-start', (evt) => {
      console.log('Holding item:', evt.detail.target.components.material.attrValue.color);
    });
  }
});