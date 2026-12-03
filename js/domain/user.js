export class User {
  #name;

  constructor(name, email) {
    if (new.target === User) throw new TypeError("User is abstract.");
    this.#name = name;
    this.email = email;
  }

  get name() {
    return this.#name;
  }

  profile() {
    throw new Error("abstract method");
  }
}

export class Researcher extends User {
  profile() {
    return "Researcher";
  }
}
export class Visitor extends User {
  profile() {
    return "Visitor";
  }
}
export class Technician extends User {
  profile() {
    return "Technician";
  }
}
export class Administrator extends User {
  profile() {
    return "Administrator";
  }
}
