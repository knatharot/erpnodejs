import { pool } from "../../../config/db.js";

export const getEducation = async (req, res) => {
  const id = req.params.id;
  try {
    const result = await pool.execute(`CALL sp_GetEducation(?)`, [id]);
    res.send(result[0][0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const getEducations = async (req, res) => {
  try {
    const result = await pool.execute(`CALL sp_GetEducations`);
    res.send(result[0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const updateEducation = async (req, res) => {
  let { peducation_id, peducation_code, peducation_name, pstatus } = req.body;
  peducation_id = req.body.education_id;
  peducation_code = req.body.education_code;
  peducation_name = req.body.education_name;
  pstatus = req.body.status;

  try {
    const result = await pool.execute(`CALL sp_UpdateEducation(?, ?, ?, ?)`, [
      peducation_id,
      peducation_code,
      peducation_name,
      pstatus,
    ]);
    res.send(result[0][0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const deleteEducation = async (req, res) => {
  const id = req.params.id;
  try {
    const result = await pool.execute(`CALL sp_DeleteEducation(?)`, [id]);
    res.send({ message: "success" });
  } catch (error) {
    res.status(500).send(error.message);
  }
};
