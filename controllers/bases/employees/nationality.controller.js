import { pool } from "../../../config/db.js";

export const getNationality = async (req, res) => {
  const id = req.params.id;
  try {
    const result = await pool.execute(`CALL sp_GetNationality(?)`, [id]);
    res.send(result[0][0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const getNationalities = async (req, res) => {
  try {
    const result = await pool.execute(`CALL sp_GetNationalities`);
    res.send(result[0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const updateNationality = async (req, res) => {
  let { pnationality_id, pnationality_code, pnationality_name, pstatus } =
    req.body;
  pnationality_id = req.body.nationality_id;
  pnationality_code = req.body.nationality_code;
  pnationality_name = req.body.nationality_name;
  pstatus = req.body.status;

  try {
    const result = await pool.execute(`CALL sp_UpdateNationality(?, ?, ?, ?)`, [
      pnationality_id,
      pnationality_code,
      pnationality_name,
      pstatus,
    ]);
    res.send(result[0][0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const deleteNationality = async (req, res) => {
  const id = req.params.id;
  try {
    const result = await pool.execute(`CALL sp_DeleteNationality(?)`, [id]);
    res.send({ message: "success" });
  } catch (error) {
    res.status(500).send(error.message);
  }
};
