import { pool } from "../../../config/db.js";

export const getProductUnit = async (req, res) => {
  const id = req.params.id;
  try {
    const result = await pool.execute(`CALL sp_GetProductUnit(?)`, [id]);
    res.send(result[0][0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const getProductUnits = async (req, res) => {
  try {
    const result = await pool.execute(`CALL sp_GetProductUnits`);
    res.send(result[0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const getProductUnitsByProduct = async (req, res) => {
  const id = req.params.id;
  try {
    const result = await pool.execute(`CALL sp_GetProductUnitsByProduct(?)`, [
      id,
    ]);
    res.send(result[0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const updateProductUnit = async (req, res) => {
  let {
    pproduct_unit_id,
    pproduct_id,
    punit_id,
    pproduct_ratio,
    pweight,
    pbarcode,
  } = req.body;
  pproduct_unit_id = req.body.product_unit_id;
  pproduct_id = req.body.product_id;
  punit_id = req.body.unit_id;
  pproduct_ratio = req.body.product_ratio;
  pweight = req.body.weight;
  pbarcode = req.body.barcode;

  try {
    const result = await pool.execute(
      `CALL sp_UpdateProductUnit(?, ?, ?, ?, ?, ?)`,
      [
        pproduct_unit_id,
        pproduct_id,
        punit_id,
        pproduct_ratio,
        pweight,
        pbarcode,
      ]
    );
    res.send(result[0][0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const deleteProductUnit = async (req, res) => {
  const id = req.params.id;
  try {
    const result = await pool.execute(`CALL sp_DeleteProductUnit(?)`, [id]);
    res.send({ message: "success" });
  } catch (error) {
    res.status(500).send(error.message);
  }
};
