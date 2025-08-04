import { pool } from "../../../config/db.js";

export const getBank = async (req, res) => {
  const id = req.params.id;
  try {
    const result = await pool.execute(`CALL sp_GetBank(?)`, [id]);
    res.send(result[0][0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const getBanks = async (req, res) => {
  try {
    const result = await pool.execute(`CALL sp_GetBanks`);
    res.send(result[0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const updateBank = async (req, res) => {
  let { pbank_id, pbank_code, pbank_name, pstatus } = req.body;
  pbank_id = req.body.bank_id;
  pbank_code = req.body.bank_code;
  pbank_name = req.body.bank_name;
  pstatus = req.body.status;

  try {
    const result = await pool.execute(`CALL sp_UpdateBank(?, ?, ?, ?)`, [
      pbank_id,
      pbank_code,
      pbank_name,
      pstatus,
    ]);
    res.send(result[0][0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const deleteBank = async (req, res) => {
  const id = req.params.id;
  try {
    const result = await pool.execute(`CALL sp_DeleteBank(?)`, [id]);
    res.send({ message: "success" });
  } catch (error) {
    res.status(500).send(error.message);
  }
};
