import { pool } from "../../../config/db.js";

export const getTax = async (req, res) => {
  const id = req.params.id;
  try {
    const result = await pool.execute(`CALL sp_GetTax(?)`, [id]);
    res.send(result[0][0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const getTaxs = async (req, res) => {
  try {
    const result = await pool.execute(`CALL sp_GetTaxs`);
    res.send(result[0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const updateTax = async (req, res) => {
  let { ptax_id, ptax_code, ptax_name, pratio, paccount_id, pstatus } =
    req.body;
  ptax_id = req.body.tax_id;
  ptax_code = req.body.tax_code;
  ptax_name = req.body.tax_name;
  pratio = req.body.ratio;
  paccount_id = req.body.account_id;
  pstatus = req.body.status;
  console.log(req.body);

  try {
    const result = await pool.execute(`CALL sp_UpdateTax(?, ?, ?, ?, ?, ?)`, [
      ptax_id,
      ptax_code,
      ptax_name,
      pratio,
      paccount_id,
      pstatus,
    ]);
    res.send(result[0][0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const deleteTax = async (req, res) => {
  const id = req.params.id;
  try {
    const result = await pool.execute(`CALL sp_DeleteTax(?)`, [id]);
    res.send({ message: "success" });
  } catch (error) {
    res.status(500).send(error.message);
  }
};
