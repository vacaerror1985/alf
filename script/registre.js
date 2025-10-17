function Enviar(event) {
  
    alert('Se han ingresado sus datos');

    let nombre = document.getElementById('nombre').value;
    let apellido = document.getElementById('apellido').value;
    let documento = document.getElementById('document').value;
    let correo = document.getElementById('email').value;
    let contraseña = document.getElementById('password').value;
    let institucion = document.getElementById('institucion').value;

    console.log(nombre + " " + apellido + " " + document + "" + correo + " " + contraseña);

    localStorage.setItem('usuario', nombre);
    localStorage.setItem('document', documento);
    localStorage.setItem('email', correo);
    localStorage.setItem('password', contraseña);
    localStorage.setItem('institucion', institucion)

     window.location.href = '../inicioSesion.html'; // Redirigir
}