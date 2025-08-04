import { pool } from "../../../config/db.js";

export const getCustomerGroup = async (req, res) => {
  const id = req.params.id;
  try {
    const result = await pool.execute(`CALL sp_GetCustomerGroup(?)`, [id]);
    res.send(result[0][0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const getCustomerGroups = async (req, res) => {
  try {
    const result = await pool.execute(`CALL sp_GetCustomerGroups`);
    res.send(result[0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const updateCustomerGroup = async (req, res) => {
  let {
    pcustomer_group_id,
    pcustomer_group_code,
    pcustomer_group_name,
    pstatus,
  } = req.body;
  pcustomer_group_id = req.body.customer_group_id;
  pcustomer_group_code = req.body.customer_group_code;
  pcustomer_group_name = req.body.customer_group_name;
  pstatus = req.body.status;

  try {
    const result = await pool.execute(
      `CALL sp_UpdateCustomerGroup(?, ?, ?, ?)`,
      [pcustomer_group_id, pcustomer_group_code, pcustomer_group_name, pstatus]
    );
    res.send(result[0][0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const deleteCustomerGroup = async (req, res) => {
  const id = req.params.id;
  try {
    const result = await pool.execute(`CALL sp_DeleteCustomerGroup(?)`, [id]);
    res.send({ message: "success" });
  } catch (error) {
    res.status(500).send(error.message);
  }
};
