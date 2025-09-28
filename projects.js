//1. Definimos los datos de los proyectos utilizando un arreglo de objetos
export let proyectos = [
  {
    id: "producto-1",
    titulo: "Frutos-secos",
    descripcion: "Mixtura deleite (Nueces, maní y almendra).",
    imagen: "imagenes/producto.png",
    precio: 15.50
  },
  {
    id: "producto-2",
    titulo: "Frutas-Deshidratadas",
    descripcion: "Piña deshidratada.",
    imagen: "imagenes/piña.png",
    precio: 12.00
  },
  {
    id: "producto-3",
    titulo: "Semillas",
    descripcion: "Linaza importada",
    imagen: "imagenes/lizana.png",
    precio: 18.75
  },
  {
    id: "producto-4",
    titulo: "Semillas",
    descripcion: "Chía",
    imagen: "imagenes/chia.png",
    precio: 20.50
  },
  {
    id: "producto-5",
    titulo: "Semillas",
    descripcion: "Semillas de girasol",
    imagen: "imagenes/girasol.png",
    precio: 30.00
  },
  {
    id: "producto-6",
    titulo: "Frutas-Deshidratadas",
    descripcion: "Fresas Deshidratada",
    imagen: "imagenes/fresa.png",
    precio: 45.00
  }
];

// Cargar proyectos desde LocalStorage si existen
if (localStorage.getItem("proyectos")) {
  proyectos = JSON.parse(localStorage.getItem("proyectos"));
}

// Guardar proyectos en LocalStorage
export function guardarProyectos() {
  localStorage.setItem("proyectos", JSON.stringify(proyectos));
}
