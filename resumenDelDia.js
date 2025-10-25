function generarResumen() {
      let curso = document.getElementById("curso").value;
      let docente = document.getElementById("docente").value;
      let estados = document.getElementsByClassName("estado");

      let total = estados.length;
      let presentes = 0;
      }
      for (let i = 0; i < estados.length; i++) {
        if (estados[i].checked) {
          presentes++;
        }
      }
      let ausentes = total - presentes;

      let resumen = `
        <p><b>Curso:</b> ${curso}</p>
        <p><b>Docente:</b> ${docente}</p>
        <p><b>Total de estudiantes:</b> ${total}</p>
        <p><b>Presentes:</b> ${presentes}</p>
        <p><b>Ausentes:</b> ${ausentes}</p>
      `;

      document.getElementById("resumen").innerHTML = resumen;
    