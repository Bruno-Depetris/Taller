const fetch = require('node-fetch');

exports.fetchRepuestos = async () => {
  const response = await fetch('http://apitaller.somee.com/api/Repuesto');

  // if (!response.ok) throw new Error('Error al consultar API externa');
  
  // return await response.json();

  if(!response.ok){
    throw new Error('Error al consultar API externa');
  }
  else{
    console.log('Datos obtenidos de la API externa');
    const data = await response.json();
    return data;
  }
};

exports.getOneRepuesto = async (id) => {
  const response = await fetch(`http://apitaller.somee.com/api/Repuesto/${id}`)
  if(!response.ok){
    throw new Error('Error al consultar API externa');
  }
  else{
    console.log('Datos obtenidos de la API externa');
    const data = await response.json();
    return data;
  }
}





exports.PostRepuestos = async (repuesto) => {
  const response = await fetch('http://apitaller.somee.com/api/Repuesto', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(repuesto)
  });
  if (!response.ok) throw new Error('Error al enviar datos a API externa');
  return await response.json();
}

exports.DeleteRepuestos = async (id) => {
  const response = await fetch(`http://apitaller.somee.com/api/Repuesto/${id}`, {
    method: 'DELETE'
  });
  if (!response.ok) throw new Error('Error al eliminar datos en API externa');
  return await response.json();
}

exports.PutRepuestos = async (id, repuesto) => {
  const response = await fetch(`http://apitaller.somee.com/api/Repuesto/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(repuesto)
  });
  if (!response.ok) throw new Error('Error al actualizar datos en API externa');
  return await response.json();
}

