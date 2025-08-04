import { pool } from "../../../config/db.js";

export const getPosition = async (req, res) => {
  const id = req.params.id;
  try {
    const result = await pool.execute(`CALL sp_GetPosition(?)`, [id]);
    res.send(result[0][0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const getPositions = async (req, res) => {
  try {
    const result = await pool.execute(`CALL sp_GetPositions`);
    res.send(result[0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const updatePosition = async (req, res) => {
  let { pposition_id, pposition_code, pposition_name, pstatus } = req.body;
  pposition_id = req.body.position_id;
  pposition_code = req.body.position_code;
  pposition_name = req.body.position_name;
  pstatus = req.body.status;

  try {
    const result = await pool.execute(`CALL sp_UpdatePosition(?, ?, ?, ?)`, [
      pposition_id,
      pposition_code,
      pposition_name,
      pstatus,
    ]);
    res.send(result[0][0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const deletePosition = async (req, res) => {
  const id = req.params.id;
  try {
    const result = await pool.execute(`CALL sp_DeletePosition(?)`, [id]);
    res.send({ message: "success" });
  } catch (error) {
    res.status(500).send(error.message);
  }
};
