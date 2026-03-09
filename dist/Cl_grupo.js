export default class Cl_grupo {
    acEdad = 0;
    contPersonas = 0;
    constructor() {
        this.acEdad = 0;
        this.contPersonas = 0;
    }
    procesarPersona(p) {
        // Acumulamos la edad y contamos la persona
        this.acEdad += p.edad;
        this.contPersonas++;
    }
    calcPromedio() {
        // Si no hay personas, se evita la división por cero 
        if (this.contPersonas === 0)
            return 0;
        // Fórmula del promedio: Suma total / cantidad total
        return this.acEdad / this.contPersonas;
    }
}
