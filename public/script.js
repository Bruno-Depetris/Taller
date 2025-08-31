function cargarRepuestos() {
  fetch('/api/repuestos')
    .then(res => res.json())
    .then(data => {
      const content = document.getElementById('contentArea');
      content.innerHTML = ''; // limpiar

      // Crear tabla
      const table = document.createElement('table');
      table.border = "1";
      table.style.borderCollapse = "collapse";
      table.style.width = "100%";

      // Cabecera
      const thead = document.createElement('thead');
      thead.innerHTML = `
        <tr>
          <th>ID</th>
          <th>Nombre</th>
          <th>Descripción</th>
          <th>Stock</th>
          <th>Precio</th>
        </tr>
      `;
      table.appendChild(thead);

      // Cuerpo
      const tbody = document.createElement('tbody');

      data.forEach(r => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td>${r.idRepuesto}</td>
          <td>${r.nombre}</td>
          <td>${r.descripcion}</td>
          <td>${r.stock}</td>
          <td>$${r.precio.toFixed(2)}</td>
        `;
        tbody.appendChild(tr);
      });

      table.appendChild(tbody);
      content.appendChild(table);
    })
    .catch(err => {
      console.error(err);
      document.getElementById('contentArea').innerHTML = `<p style="color:red;">Error al cargar repuestos</p>`;
    });
}
