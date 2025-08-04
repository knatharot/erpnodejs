import { pool } from "../../../config/db.js";

export const getDepartment = async (req, res) => {
  const id = req.params.id;
  try {
    const result = await pool.execute(`CALL sp_GetDepartment(?)`, [id]);
    res.send(result[0][0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const getDepartments = async (req, res) => {
  try {
    const result = await pool.execute(`CALL sp_GetDepartments`);
    res.send(result[0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const updateDepartment = async (req, res) => {
  let { pdepartment_id, pdepartment_code, pdepartment_name, pstatus } =
    req.body;
  pdepartment_id = req.body.department_id;
  pdepartment_code = req.body.department_code;
  pdepartment_name = req.body.department_name;
  pstatus = req.body.status;

  try {
    const result = await pool.execute(`CALL sp_UpdateDepartment(?, ?, ?, ?)`, [
      pdepartment_id,
      pdepartment_code,
      pdepartment_name,
      pstatus,
    ]);
    res.send(result[0][0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const deleteDepartment = async (req, res) => {
  const id = req.params.id;
  try {
    const result = await pool.execute(`CALL sp_DeleteDepartment(?)`, [id]);
    res.send({ message: "success" });
  } catch (error) {
    res.status(500).send(error.message);
  }
};
