import { pool } from "../../../config/db.js";

export const getWarehouse = async (req, res) => {
  const id = req.params.id;
  try {
    const result = await pool.execute(`CALL sp_GetWarehouse(?)`, [id]);
    res.send(result[0][0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const getWarehouses = async (req, res) => {
  try {
    const result = await pool.execute(`CALL sp_GetWarehouses`);
    res.send(result[0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const updateWarehouse = async (req, res) => {
  let { pwarehouse_id, pwarehouse_code, pwarehouse_name, pstatus } = req.body;
  pwarehouse_id = req.body.warehouse_id;
  pwarehouse_code = req.body.warehouse_code;
  pwarehouse_name = req.body.warehouse_name;
  pstatus = req.body.status;

  try {
    const result = await pool.execute(`CALL sp_UpdateWarehouse(?, ?, ?, ?)`, [
      pwarehouse_id,
      pwarehouse_code,
      pwarehouse_name,
      pstatus,
    ]);
    res.send(result[0][0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const deleteWarehouse = async (req, res) => {
  const id = req.params.id;
  try {
    const result = await pool.execute(`CALL sp_DeleteWarehouse(?)`, [id]);
    res.send({ message: "success" });
  } catch (error) {
    res.status(500).send(error.message);
  }
};
