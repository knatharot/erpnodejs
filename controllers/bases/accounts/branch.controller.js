import { pool } from "../../../config/db.js";

export const getBranch = async (req, res) => {
  const id = req.params.id;
  try {
    const result = await pool.execute(`CALL sp_GetBranch(?)`, [id]);
    res.send(result[0][0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const getBranchs = async (req, res) => {
  try {
    const result = await pool.execute(`CALL sp_GetBranchs`);
    res.send(result[0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const updateBranch = async (req, res) => {
  let { pbranch_id, pbranch_code, pbranch_name, pstatus } = req.body;
  pbranch_id = req.body.branch_id;
  pbranch_code = req.body.branch_code;
  pbranch_name = req.body.branch_name;
  pstatus = req.body.status;

  try {
    const result = await pool.execute(`CALL sp_UpdateBranch(?, ?, ?, ?)`, [
      pbranch_id,
      pbranch_code,
      pbranch_name,
      pstatus,
    ]);
    res.send(result[0][0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const deleteBranch = async (req, res) => {
  const id = req.params.id;
  try {
    const result = await pool.execute(`CALL sp_DeleteBranch(?)`, [id]);
    res.send({ message: "success" });
  } catch (error) {
    res.status(500).send(error.message);
  }
};
