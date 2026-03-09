export default class Cl_persona {
    private _edad: number = 0;

    constructor(edad: number) {
        this.edad = edad;
    }

    set edad(edad: number) {
        this._edad = +edad;
    }

    get edad(): number {
        return this._edad;
    }
}