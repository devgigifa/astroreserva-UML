export class CelestialObject {
  constructor(name, type) {
    this.name = name;
    this.type = type;
    Object.freeze(this);
  }
}
