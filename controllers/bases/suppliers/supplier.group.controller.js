import { pool } from "../../../config/db.js";

export const getSupplierGroup = async (req, res) => {
  const id = req.params.id;
  try {
    const result = await pool.execute(`CALL sp_GetSupplierGroup(?)`, [id]);
    res.send(result[0][0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const getSupplierGroups = async (req, res) => {
  try {
    const result = await pool.execute(`CALL sp_GetSupplierGroups`);
    res.send(result[0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const updateSupplierGroup = async (req, res) => {
  let {
    psupplier_group_id,
    psupplier_group_code,
    psupplier_group_name,
    pstatus,
  } = req.body;
  psupplier_group_id = req.body.supplier_group_id;
  psupplier_group_code = req.body.supplier_group_code;
  psupplier_group_name = req.body.supplier_group_name;
  pstatus = req.body.status;

  try {
    const result = await pool.execute(
      `CALL sp_UpdateSupplierGroup(?, ?, ?, ?)`,
      [psupplier_group_id, psupplier_group_code, psupplier_group_name, pstatus]
    );
    res.send(result[0][0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const deleteSupplierGroup = async (req, res) => {
  const id = req.params.id;
  try {
    const result = await pool.execute(`CALL sp_DeleteSupplierGroup(?)`, [id]);
    res.send({ message: "success" });
  } catch (error) {
    res.status(500).send(error.message);
  }
};
