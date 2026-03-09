export default class Cl_persona {
    _edad = 0;
    constructor(edad) {
        this.edad = edad;
    }
    set edad(edad) {
        this._edad = +edad;
    }
    get edad() {
        return this._edad;
    }
}
