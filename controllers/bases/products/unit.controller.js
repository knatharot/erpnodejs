import { pool } from "../../../config/db.js";

export const getUnit = async (req, res) => {
  const id = req.params.id;
  try {
    const result = await pool.execute(`CALL sp_GetUnit(?)`, [id]);
    res.send(result[0][0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const getUnits = async (req, res) => {
  try {
    const result = await pool.execute(`CALL sp_GetUnits`);
    res.send(result[0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const updateUnit = async (req, res) => {
  let { punit_id, punit_code, punit_name, punit_name_en, pstatus } = req.body;
  punit_id = req.body.unit_id;
  punit_code = req.body.unit_code;
  punit_name = req.body.unit_name;
  punit_name_en = req.body.unit_name_en;
  pstatus = req.body.status;
  console.log(req.body);

  try {
    const result = await pool.execute(`CALL sp_UpdateUnit(?, ?, ?, ?, ?)`, [
      punit_id,
      punit_code,
      punit_name,
      punit_name_en,
      pstatus,
    ]);
    res.send(result[0][0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const deleteUnit = async (req, res) => {
  const id = req.params.id;
  try {
    const result = await pool.execute(`CALL sp_DeleteUnit(?)`, [id]);
    res.send({ message: "success" });
  } catch (error) {
    res.status(500).send(error.message);
  }
};
