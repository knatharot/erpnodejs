import { pool } from "../../../config/db.js";

export const getReport = async (req, res) => {
  const id = req.params.id;
  try {
    const result = await pool.execute(`CALL sp_GetReport(?)`, [id]);
    res.send(result[0][0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const getReports = async (req, res) => {
  try {
    const result = await pool.execute(`CALL sp_GetReports`);
    res.send(result[0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const updateReport = async (req, res) => {
  let {
    preport_id,
    preport_name,
    plink_name,
    preport_group_id,
    pparam_date,
    pparam_customer,
    pparam_room,
  } = "";
  preport_id = req.body.report_id;
  preport_name = req.body.report_name;
  plink_name = req.body.link_name;
  preport_group_id = req.body.report_group_id;
  pparam_date = req.body.param_date === true ? 1 : 0;
  pparam_customer = req.body.param_customer === true ? 1 : 0;
  pparam_room = req.body.param_room === true ? 1 : 0;
  console.log(req.body);

  try {
    const result = await pool.execute(
      `CALL sp_UpdateReport(?, ?, ?, ?, ?, ?, ?)`,
      [
        preport_id,
        preport_name,
        plink_name,
        preport_group_id,
        pparam_date,
        pparam_customer,
        pparam_room,
      ]
    );
    res.send(result[0][0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const deleteReport = async (req, res) => {
  const id = req.params.id;

  try {
    const result = await pool.execute(`CALL sp_DeleteReport(?)`, [id]);
    res.send({ message: "success" });
  } catch (error) {
    res.status(500).send(error.message);
  }
};
