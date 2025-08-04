import { pool } from "../../../config/db.js";

export const getProductType = async (req, res) => {
  const id = req.params.id;
  try {
    const result = await pool.execute(`CALL sp_GetProductType(?)`, [id]);
    res.send(result[0][0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const getProductTypes = async (req, res) => {
  try {
    const result = await pool.execute(`CALL sp_GetProductTypes`);
    res.send(result[0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const updateProductType = async (req, res) => {
  let {
    pproduct_type_id,
    pproduct_type_code,
    pproduct_type_name,
    pproduct_group_id,
    pstatus,
  } = req.body;
  pproduct_type_id = req.body.product_type_id;
  pproduct_type_code = req.body.product_type_code;
  pproduct_type_name = req.body.product_type_name;
  pproduct_group_id = req.body.product_group_id;
  pstatus = req.body.status;

  try {
    const result = await pool.execute(
      `CALL sp_UpdateProductType(?, ?, ?, ?, ?)`,
      [
        pproduct_type_id,
        pproduct_type_code,
        pproduct_type_name,
        pproduct_group_id,
        pstatus,
      ]
    );
    res.send(result[0][0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const deleteProductType = async (req, res) => {
  const id = req.params.id;
  try {
    const result = await pool.execute(`CALL sp_DeleteProductType(?)`, [id]);
    res.send({ message: "success" });
  } catch (error) {
    res.status(500).send(error.message);
  }
};
