const fetch = require('node-fetch');

exports.fetchClientes = async () => {
  const response = await fetch('http://apitaller.somee.com/api/Cliente');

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

exports.getOneCliente = async (id) => {
  const response = await fetch(`http://apitaller.somee.com/api/Cliente/${id}`)
  if(!response.ok){
    throw new Error('Error al consultar API externa');
  }
  else{
    console.log('Datos obtenidos de la API externa');
    const data = await response.json();
    return data;
  }

  return await response.json();
}

exports.PostClientes = async (cliente) => {
  const response = await fetch('http://apitaller.somee.com/api/Cliente', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(cliente)
  });
  if (!response.ok) throw new Error('Error al enviar datos a API externa');
  return await response.json();

  return await response.json();

}

exports.DeleteClientes = async (id) => {
  const response = await fetch(`http://apitaller.somee.com/api/Cliente/${id}`, {
    method: 'DELETE'
  });
  if (!response.ok) throw new Error('Error al eliminar datos en API externa');
  return await response.json();



}