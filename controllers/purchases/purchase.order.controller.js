import { pool } from "../../config/db.js";

export const getPurchaseOrder = async (req, res) => {
  const id = req.params.id;
  try {
    const result = await pool.execute(`CALL sp_GetPurchaseOrder(?)`, [id]);
    res.send(result[0][0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const getPurchaseOrders = async (req, res) => {
  try {
    const result = await pool.execute(`CALL sp_GetPurchaseOrders`);
    res.send(result[0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const updatePurchaseOrder = async (req, res) => {
  let { pmenu_id, pmenu_name, picon_name, plink_name, pordinal } = "";
  pmenu_id = req.body.menu_id;
  pmenu_name = req.body.menu_name;
  picon_name = req.body.icon_name;
  plink_name = req.body.link_name;
  pordinal = parseInt(req.body.ordinal);
  console.log(req.body);

  try {
    const result = await pool.execute(
      `CALL sp_UpdatePurchaseOrder(?, ?, ?, ?, ?)`,
      [pmenu_id, pmenu_name, picon_name, plink_name, pordinal]
    );
    res.send(result[0][0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const deletePurchaseOrder = async (req, res) => {
  const id = req.params.id;
  try {
    const result = await pool.execute(`CALL sp_DeletePurchaseOrder(?)`, [id]);
    res.send({ message: "success" });
  } catch (error) {
    res.status(500).send(error.message);
  }
};
