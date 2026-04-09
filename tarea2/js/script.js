function agregarPersona() {
  let nombre = document.getElementById('nombre').value

  if (nombre.length < 3) {
    alert('el nombre que tiene que tener mas de 3 letras')
    return
  }
  if (!/^[a-zA-Z]+$/.test(nombre)) {
    alert('el nombre solo permite letras')
    return
  }
  let tabla = document.getElementById('tabla').getElementsByTagName('tbody')[0]

  let nuevaFila = tabla.insertRow()

  let celdaNombre = nuevaFila.insertCell(0)

  celdaNombre.textContent = nombre

  document.getElementById('nombre').value = ''
}
