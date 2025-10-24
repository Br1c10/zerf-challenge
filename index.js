class Producto {
    precio() {
        throw new Error('Debe implementarse en la subclase');
    }
}


// Vuelo

class Vuelo extends Producto {
    constructor(fechaSalida, fechaRegreso, aerolinea, precioBase) {
        super();
        this.fechaSalida = fechaSalida;
        this.fechaRegreso = fechaRegreso;
        this.aerolinea = aerolinea;
        this.precioBase = precioBase;
    }

    precio() {
        return this.precioBase;
    }
}


//Alojamiento 

class Alojamiento extends Producto {
    constructor(direccion, noches) {
        super();
        this.direccion = direccion;
        this.noches = noches;
    }
}

// Hotel
class Hotel extends Alojamiento {
    constructor(direccion, noches, nombre, estrellas) {
        super(direccion, noches);
        this.nombre = nombre;
        this.estrellas = estrellas;
    }

    precio() {
        return this.noches * (10000 * this.estrellas);
    }
}

// Casa o Departamento
class Casa extends Alojamiento {
    constructor(direccion, noches, ambientes) {
        super(direccion, noches);
        this.ambientes = ambientes;
    }

    precio() {
        let costoNoche = 0;
        if (this.ambientes === 1) costoNoche = 15000;
        else if (this.ambientes <= 4) costoNoche = 30000;
        else costoNoche = 50000;
        return this.noches * costoNoche;
    }
}

//  Complejo 
class Complejo extends Alojamiento {
    constructor(direccion, noches, totalUnidades, unidadesAlquiladas) {
        super(direccion, noches);
        this.totalUnidades = totalUnidades;
        this.unidadesAlquiladas = unidadesAlquiladas;
    }

    precio() {
        const casa = new Casa(this.direccion, this.noches, 3);
        const precioUnidad = casa.precio();
        let descuento = Math.min((this.unidadesAlquiladas - 1) * 0.1, 0.5);
        return this.unidadesAlquiladas * precioUnidad * (1 - descuento);
    }
}


// Paquete compuesto

class Paquete extends Producto {
    constructor(nombre, productos = []) {
        super();
        this.nombre = nombre;
        this.productos = productos;
    }

    agregarProducto(producto) {
        this.productos.push(producto);
    }

    precio() {
        return this.productos.reduce((total, p) => total + p.precio(), 0);
    }
}


//Usuario
class Usuario {
    constructor(nombre, presupuesto, historial) {
        this.nombre = nombre;
        this.presupuesto = presupuesto;
        this.historial = historial || [];
    }

    contratar(producto) {
        const costo = producto.precio();
        console.log(`${this.nombre} contrató ${producto.constructor.name} por $${costo.toLocaleString()}`);

        if (this.presupuesto >= costo) {
            this.historial.push(producto);
            this.presupuesto -= costo;
        } else {
            console.log(`${this.nombre} no tiene fondos suficientes (${this.presupuesto.toLocaleString()} < ${costo.toLocaleString()})`);
        }
    }
}



console.log("=== Challenge ZERF ===");

const vuelo1 = new Vuelo('2025-12-01', '2025-12-10', 'AeroMéxico', 50_000);
const hotel1 = new Hotel('Av. Siempre Viva 742', 5, 'Hotel Sol', 4);
const casa1 = new Casa('Calle Luna 12', 3, 2);
const complejo1 = new Complejo('Ruta 9', 5, 3, 3);

const paquete = new Paquete('Paquete Cancún', [vuelo1, casa1]);

paquete.agregarProducto(casa1);
paquete.agregarProducto(complejo1);

const usuario = new Usuario('Bricio', 750_000, [1]);

// Usuario contrata el paquete-casa1-hotel1-complejo1
usuario.contratar(paquete);

console.log(`Presupuesto restante: $${usuario.presupuesto.toLocaleString()}`);

// Bonus: ordenar usuarios y recomendar
const usuarios = [
    new Usuario('Ana', 100_000, [1, 2]),
    new Usuario('Luis', 200_000, [1, 2, 3]),
    usuario
];

// Ordenar de mayor a menor por cantidad de productos adquiridos
usuarios.sort((a, b) => b.historial.length - a.historial.length);
console.log("\nUsuarios ordenados por cantidad de compras:");
usuarios.forEach(u => console.log(`${u.nombre} (${u.historial.length} compras)`));

// BONUS: productos que el usuario podría comprar
const productos = [vuelo1, hotel1, casa1, complejo1];
const disponibles = productos.filter(p => p.precio() <= usuario.presupuesto);
console.log("\nProductos que Bricio podría comprar con su presupuesto restante:");
disponibles.forEach(p => console.log(`- ${p.constructor.name} ($${p.precio().toLocaleString()})`));

// console.log(usuarios)
