const clientesService = require('../services/clientes.service');

exports.getClientes = async (req, res) => {
  try {
    const clientes = await clientesService.fetchClientes();
    res.json(clientes);
  } catch (error) {
    
    res.status(500).json({ error: error.message });
  }
};

exports.getOnlyCliente = async ( req, res) => {
  try{
    const cliente = await clientesService.getOneCliente(req.params.id)
    res.json(cliente)
  }catch (error) {
    
    res.status(500).json({ error: error.message });
  }
}   

exports.putCliente = async (req, res) => {
  const id = req.params.id;
  const cliente = req.body;
  try {
    const updatedCliente = await clientesService.PutClientes(id, cliente);
    res.json(updatedCliente);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

exports.deleteCliente = async (req, res) => {
  const id = req.params.id;
  try {
    const deletedCliente = await clientesService.DeleteClientes(id);
    res.json(deletedCliente);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
} 

exports.postCliente = async (req, res) => {
  const cliente = req.body;
  try {
    const newCliente = await clientesService.PostClientes(cliente);
    res.status(201).json(newCliente);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}   