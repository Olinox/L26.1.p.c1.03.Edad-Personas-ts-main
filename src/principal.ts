/** 
 * 3. EDAD PERSONAS
 * 3. Conociendo la edad de varias personas, indicar la edad promedio. 
 * Ej. Edades de las personas es: 15, 14, 19, 20, 16 y 18
 * La salida requerida presenta el siguiente formato:
 * La edad promedio es 17
 */

import Cl_persona from "./Cl_persona.js";
import Cl_grupo from "./Cl_grupo.js";

// Instanciamos las personas según el ejemplo: 15, 14, 19, 20, 16, 18
const persona1 = new Cl_persona(15);
const persona2 = new Cl_persona(14);
const persona3 = new Cl_persona(19);
const persona4 = new Cl_persona(20);
const persona5 = new Cl_persona(16);
const persona6 = new Cl_persona(18);

const miGrupo = new Cl_grupo();

// Procesamos cada persona
miGrupo.procesarPersona(persona1);
miGrupo.procesarPersona(persona2);
miGrupo.procesarPersona(persona3);
miGrupo.procesarPersona(persona4);
miGrupo.procesarPersona(persona5);
miGrupo.procesarPersona(persona6);

let body = document.getElementById("body");
if (body) {
    body.innerHTML = `La edad promedio es ${miGrupo.calcPromedio()}`;
}