import { pool } from "../../../config/db.js";

export const getProduct = async (req, res) => {
  const id = req.params.id;
  try {
    const result = await pool.execute(`CALL sp_GetProduct(?)`, [id]);
    res.send(result[0][0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const getProducts = async (req, res) => {
  try {
    const result = await pool.execute(`CALL sp_GetProducts`);
    res.send(result[0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const updateProduct = async (req, res) => {
  let {
    pproduct_id,
    pproduct_code,
    pproduct_name,
    pproduct_name_en,
    pproduct_price_std,
    pproduct_cost_std,
    punit_id,
    pdepartment_id,
    pminimum_stock,
    pmaximum_stock,
    psafety_stock,
    preorder_point,
    plead_time,
    pallergen,
    pproduct_group_id,
    paccount_id,
    pimage_file_name,
    pstatus,
  } = req.body;
  pproduct_id = req.body.product_id;
  pproduct_code = req.body.product_code;
  pproduct_name = req.body.product_name;
  pproduct_name_en = req.body.product_name_en;
  pproduct_price_std = req.body.product_price_std;
  pproduct_cost_std = req.body.product_cost_std;
  punit_id = parseInt(req.body.unit_id);
  pdepartment_id = parseInt(req.body.department_id);
  pminimum_stock = parseInt(req.body.minimum_stock);
  pmaximum_stock = parseInt(req.body.maximum_stock);
  psafety_stock = parseInt(req.body.safety_stock);
  preorder_point = parseInt(req.body.order_point);
  plead_time = parseInt(req.body.lead_time);
  pallergen = req.body.allergen;
  pproduct_group_id = parseInt(req.body.product_group_id);
  paccount_id = parseInt(req.body.account_id);
  pimage_file_name = req.body.image_file_name;
  pstatus = req.body.status;
  console.log(req.body);

  try {
    const result = await pool.execute(
      `CALL sp_UpdateProduct(
      ?, ?, ?, ?, ?, ?, ?, ?, ?, ?,
      ?, ?, ?, ?, ?, ?, ?, ?
      )`,
      [
        pproduct_id,
        pproduct_code,
        pproduct_name,
        pproduct_name_en,
        pproduct_price_std,
        pproduct_cost_std,
        punit_id,
        pdepartment_id,
        pminimum_stock,
        pmaximum_stock,
        psafety_stock,
        preorder_point,
        plead_time,
        pallergen,
        pproduct_group_id,
        paccount_id,
        pimage_file_name,
        pstatus,
      ]
    );
    res.send(result[0][0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const deleteProduct = async (req, res) => {
  const id = req.params.id;
  try {
    const result = await pool.execute(`CALL sp_DeleteProduct(?)`, [id]);
    res.send({ message: "success" });
  } catch (error) {
    res.status(500).send(error.message);
  }
};
