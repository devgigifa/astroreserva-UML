export class Period {
  constructor(start, end) {
    if (end <= start) throw new Error("The end of a period must be after its start.");
    this.start = start;
    this.end = end;
    Object.freeze(this);
  }

  // GRASP Information Expert: the period knows its own dates.
  overlaps(other) {
    return this.start < other.end && other.start < this.end;
  }
}
