import { Professor } from "./clases/Professor";
import { Student } from "./clases/Student";

export async function runObserver() : Promise<void>{
    console.log("OBSERVER: Profesor -> Alumnos");
    const profesor = new Professor();
    const felix = new Student("felix");
    const naza = new Student("naza");

    profesor.subscribe(felix);
    profesor.subscribe(naza);

    profesor.publish("TP1: introdución-typescript - entrega viernes 18:00.");
    profesor.unsubscribe(naza);
    profesor.publish("TP2: Patrones - entrega martes 18:00.");
}