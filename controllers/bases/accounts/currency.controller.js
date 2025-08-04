import { pool } from "../../../config/db.js";

export const getCurrency = async (req, res) => {
  const id = req.params.id;
  try {
    const result = await pool.execute(`CALL sp_GetCurrency(?)`, [id]);
    res.send(result[0][0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const getCurrencies = async (req, res) => {
  try {
    const result = await pool.execute(`CALL sp_GetCurrencies`);
    res.send(result[0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const updateCurrency = async (req, res) => {
  let { pcurrency_id, pcurrency_code, pcurrency_name, pstatus } = req.body;
  pcurrency_id = req.body.currency_id;
  pcurrency_code = req.body.currency_code;
  pcurrency_name = req.body.currency_name;
  pstatus = req.body.status;
  console.log(req.body);

  try {
    const result = await pool.execute(`CALL sp_UpdateCurrency(?, ?, ?, ?)`, [
      pcurrency_id,
      pcurrency_code,
      pcurrency_name,
      pstatus,
    ]);
    res.send(result[0][0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const deleteCurrency = async (req, res) => {
  const id = req.params.id;
  try {
    const result = await pool.execute(`CALL sp_DeleteCurrency(?)`, [id]);
    res.send({ message: "success" });
  } catch (error) {
    res.status(500).send(error.message);
  }
};
