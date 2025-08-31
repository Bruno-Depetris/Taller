const repuestosService = require('../services/repuestos.service');

exports.getRepuestos = async (req, res) => {
  try {
    const repuestos = await repuestosService.fetchRepuestos();
    res.json(repuestos);
  } catch (error) {
    
    res.status(500).json({ error: error.message });
  }
};

exports.getOnlyRepuesto = async ( req, res) => {
  try{
    const repuesto = await repuestosService.getOneRepuesto(req.params.id)
    res.json(repuesto)
  }catch (error) {
    
    res.status(500).json({ error: error.message });
  }
}


exports.putRepuesto = async (req, res) => {
  const id = req.params.id;
  const repuesto = req.body;
  try {
    const updatedRepuesto = await repuestosService.PutRepuestos(id, repuesto);
    res.json(updatedRepuesto);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

exports.deleteRepuesto = async (req, res) => {
  const id = req.params.id;
  try {
    const deletedRepuesto = await repuestosService.DeleteRepuestos(id);
    res.json(deletedRepuesto);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
} 

exports.postRepuesto = async (req, res) => {
  const repuesto = req.body;
  try {
    const newRepuesto = await repuestosService.PostRepuestos(repuesto);
    res.status(201).json(newRepuesto);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}        