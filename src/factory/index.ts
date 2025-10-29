import { NotifierFactory } from "./clases/NotifierFactorty";

export function runFactory():void{
    console.log("\nFACTORY: Crear notificaciones (Email / SMS / WhatsApp");

    const email = NotifierFactory.create("email");
    const sms = NotifierFactory.create("sms");
    const whatsapp = NotifierFactory.create("whatsapp");

    email.send("felix@gmail.com", "Recordatorio de clase a las 12:00");
    sms.send("+543718587681", "ya está disponible tu nota del parcial");
    whatsapp.send("+5493700000000", "Se reprogramó la entrega de nota para las 14:00");
}