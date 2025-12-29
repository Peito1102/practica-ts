const cajita = {
    nombre : 'Renzo',
    apellido : 'Vasquez',
    edad : 23,
    adress : {
        city : 'Arequipa',
    }
};

console.log(cajita);

 //structuredClone esto es para que se pueda clonar todo el objeto osea que tamnbien los objetos que tienen dentro tambien se clonan
const joel = structuredClone(cajita);

joel.nombre = 'Joel';
joel.adress.city = 'Lima'

console.log(joel);

