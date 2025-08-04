import { pool } from "../../config/db.js";

export const getPurchaseRequest = async (req, res) => {
  const id = req.params.id;
  try {
    const result = await pool.execute(`CALL sp_GetPurchaseRequest(?)`, [id]);
    res.send(result[0][0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const getPurchaseRequests = async (req, res) => {
  try {
    const result = await pool.execute(`CALL sp_GetPurchaseRequests`);
    res.send(result[0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const updatePurchaseRequest = async (req, res) => {
  let { pmenu_id, pmenu_name, picon_name, plink_name, pordinal } = "";
  pmenu_id = req.body.menu_id;
  pmenu_name = req.body.menu_name;
  picon_name = req.body.icon_name;
  plink_name = req.body.link_name;
  pordinal = parseInt(req.body.ordinal);
  console.log(req.body);

  try {
    const result = await pool.execute(
      `CALL sp_UpdatePurchaseRequest(?, ?, ?, ?, ?)`,
      [pmenu_id, pmenu_name, picon_name, plink_name, pordinal]
    );
    res.send(result[0][0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const deletePurchaseRequest = async (req, res) => {
  const id = req.params.id;
  try {
    const result = await pool.execute(`CALL sp_DeletePurchaseRequest(?)`, [id]);
    res.send({ message: "success" });
  } catch (error) {
    res.status(500).send(error.message);
  }
};
