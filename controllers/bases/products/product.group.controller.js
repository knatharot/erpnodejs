import { pool } from "../../../config/db.js";

export const getProductGroup = async (req, res) => {
  const id = req.params.id;
  try {
    const result = await pool.execute(`CALL sp_GetProductGroup(?)`, [id]);
    res.send(result[0][0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const getProductGroups = async (req, res) => {
  try {
    const result = await pool.execute(`CALL sp_GetProductGroups`);
    res.send(result[0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const updateProductGroup = async (req, res) => {
  let { pproduct_group_id, pproduct_group_code, pproduct_group_name, pstatus } =
    req.body;
  pproduct_group_id = req.body.product_group_id;
  pproduct_group_code = req.body.product_group_code;
  pproduct_group_name = req.body.product_group_name;
  pstatus = req.body.status;

  try {
    const result = await pool.execute(
      `CALL sp_UpdateProductGroup(?, ?, ?, ?)`,
      [pproduct_group_id, pproduct_group_code, pproduct_group_name, pstatus]
    );
    res.send(result[0][0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const deleteProductGroup = async (req, res) => {
  const id = req.params.id;
  try {
    const result = await pool.execute(`CALL sp_DeleteProductGroup(?)`, [id]);
    res.send({ message: "success" });
  } catch (error) {
    res.status(500).send(error.message);
  }
};
