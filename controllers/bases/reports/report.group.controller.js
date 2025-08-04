import { pool } from "../../../config/db.js";

export const getReportGroup = async (req, res) => {
  const id = req.params.id;
  try {
    const result = await pool.execute(`CALL sp_GetReportGroup(?)`, [id]);
    res.send(result[0][0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const getReportGroups = async (req, res) => {
  try {
    const result = await pool.execute(`CALL sp_GetReportGroups`);
    res.send(result[0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const updateReportGroup = async (req, res) => {
  let { preport_group_id, preport_group_name } = "";
  preport_group_id = req.body.report_group_id;
  preport_group_name = req.body.report_group_name;

  try {
    const result = await pool.execute(`CALL sp_UpdateReportGroup(?, ?)`, [
      preport_group_id,
      preport_group_name,
    ]);
    res.send(result[0][0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const deleteReportGroup = async (req, res) => {
  const id = req.params.id;
  console.log(id);

  try {
    const result = await pool.execute(`CALL sp_DeleteReportGroup(?)`, [id]);
    res.send({ message: "success" });
  } catch (error) {
    res.status(500).send(error.message);
  }
};
