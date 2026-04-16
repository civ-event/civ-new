import * as PIXI from "pixi.js";
import { Spine } from "pixi-spine";
/**
 * @public
 */
class SpineAppObject {
  constructor() {
    this.app = null;
    (this.Containers = {}), (this.spineAnimations = {});
  }

  setApp(options) {
    this.app = new PIXI.Application(options);
  }
  getApp() {
    return this.app;
  }

  addContainer(name) {
    this.Containers[name] = new PIXI.Container();
  }
  getContainer(name) {
    return this.Containers[name];
  }

  addSpineAnimations(name, spineData) {
    this.spineAnimations[name] = new Spine(spineData);
  }
  getSpineAnimations(name) {
    return this.spineAnimations[name];
  }
}

SpineAppObject.getInstance = (function () {
  let instance;
  return function () {
    if (!instance) {
      instance = new SpineAppObject();
    }
    return instance;
  };
})();
let spineApp = SpineAppObject.getInstance();
export { spineApp };
