import { pool } from "../../../config/db.js";

export const getPay = async (req, res) => {
  const id = req.params.id;
  try {
    const result = await pool.execute(`CALL sp_GetPay(?)`, [id]);
    res.send(result[0][0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const getPays = async (req, res) => {
  try {
    const result = await pool.execute(`CALL sp_GetPays`);
    res.send(result[0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const updatePay = async (req, res) => {
  let { ppay_id, ppay_code, ppay_name, pstatus } = req.body;
  ppay_id = req.body.pay_id;
  ppay_code = req.body.pay_code;
  ppay_name = req.body.pay_name;
  pstatus = req.body.status;

  try {
    const result = await pool.execute(`CALL sp_UpdatePay(?, ?, ?, ?)`, [
      ppay_id,
      ppay_code,
      ppay_name,
      pstatus,
    ]);
    res.send(result[0][0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const deletePay = async (req, res) => {
  const id = req.params.id;
  try {
    const result = await pool.execute(`CALL sp_DeletePay(?)`, [id]);
    res.send({ message: "success" });
  } catch (error) {
    res.status(500).send(error.message);
  }
};
