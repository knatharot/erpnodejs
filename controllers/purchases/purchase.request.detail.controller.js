import { pool } from "../../config/db.js";

export const getPurchaseRequestDetail = async (req, res) => {
  const id = req.params.id;
  try {
    const result = await pool.execute(`CALL sp_GetPurchaseRequestDetail(?)`, [
      id,
    ]);
    res.send(result[0][0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const getPurchaseRequestDetails = async (req, res) => {
  const id = req.params.id;

  try {
    const result = await pool.execute(`CALL sp_GetPurchaseRequestDetails(?)`, [
      id,
    ]);
    res.send(result[0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const updatePurchaseRequestDetail = async (req, res) => {
  let {
    pmenu_id,
    pmenu_detail_id,
    pmenu_detail_name,
    plink_detail_name,
    pordinal_detail,
  } = "";
  pmenu_id = req.body.menu_id;
  pmenu_detail_id = req.body.menu_detail_id;
  pmenu_detail_name = req.body.menu_detail_name;
  plink_detail_name = req.body.link_detail_name;
  pordinal_detail = parseInt(req.body.ordinal_detail);

  try {
    const result = await pool.execute(
      `CALL sp_UpdatePurchaseRequestDetail(?, ?, ?, ?, ?)`,
      [
        pmenu_id,
        pmenu_detail_id,
        pmenu_detail_name,
        plink_detail_name,
        pordinal_detail,
      ]
    );
    res.send(result[0][0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const deletePurchaseRequestDetail = async (req, res) => {
  const id = req.params.id;
  try {
    const result = await pool.execute(
      `CALL sp_DeletePurchaseRequestDetail(?)`,
      [id]
    );
    res.send({ message: "success" });
  } catch (error) {
    res.status(500).send(error.message);
  }
};
