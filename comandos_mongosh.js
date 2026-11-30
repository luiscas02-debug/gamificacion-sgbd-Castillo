// ============================================================================
// PROYECTO: Blog de SGBD - MongoDB (Caso práctico: Tienda Moda Chic)
// CURSO: Gestión de Base de Datos - UNACHI
// INTEGRANTES: Idoya Stonestreet y M. Castillo
// ============================================================================

// 1. Seleccionar o crear la base de datos 'moda_chic'
use moda_chic

// 2. CREATE: Insertar un producto en la colección 'productos'
db.productos.insertOne({
  nombre: "Blusa elegante",
  categoria: "Blusas",
  precio: 18.50,
  colores: ["blanco", "negro", "rosado"],
  tallas: ["S", "M", "L"],
  disponible: true
})

// 3. READ: Consultar los productos de la categoría 'Blusas'
db.productos.find({ categoria: "Blusas" })

// 4. UPDATE: Actualizar el precio del producto 'Blusa elegante' a 19.00
db.productos.updateOne(
  { nombre: "Blusa elegante" },
  { $set: { precio: 19.00 } }
)

// 5. Verificar que el precio se actualizó correctamente
db.productos.find({ nombre: "Blusa elegante" })

// 6. DELETE: Eliminar el producto del catálogo
db.productos.deleteOne({ nombre: "Blusa elegante" })