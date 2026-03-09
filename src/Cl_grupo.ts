import Cl_persona from "./Cl_persona.js";

export default class Cl_grupo {
    private acEdad: number = 0;
    private contPersonas: number = 0;

    constructor() {
        this.acEdad = 0;
        this.contPersonas = 0;
    }

    procesarPersona(p: Cl_persona): void {
        // Acumulamos la edad y contamos la persona
        this.acEdad += p.edad;
        this.contPersonas++;
    }

    calcPromedio(): number {
        // Si no hay personas, se evita la división por cero 
        if (this.contPersonas === 0) return 0;
        
        // Fórmula del promedio: Suma total / cantidad total
        return this.acEdad / this.contPersonas;
    }
}