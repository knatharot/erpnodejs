import { pool } from "../../../config/db.js";

export const getMenu = async (req, res) => {
  const id = req.params.id;
  try {
    const result = await pool.execute(`CALL sp_GetMenu(?)`, [id]);
    res.send(result[0][0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const getMenus = async (req, res) => {
  try {
    const result = await pool.execute(`CALL sp_GetMenus`);
    res.send(result[0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const updateMenu = async (req, res) => {
  let { pmenu_id, pmenu_name, picon_name, plink_name, pordinal } = "";
  pmenu_id = req.body.menu_id;
  pmenu_name = req.body.menu_name;
  picon_name = req.body.icon_name;
  plink_name = req.body.link_name;
  pordinal = parseInt(req.body.ordinal);

  try {
    const result = await pool.execute(`CALL sp_UpdateMenu(?, ?, ?, ?, ?)`, [
      pmenu_id,
      pmenu_name,
      picon_name,
      plink_name,
      pordinal,
    ]);
    res.send(result[0][0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const deleteMenu = async (req, res) => {
  const id = req.params.id;
  try {
    const result = await pool.execute(`CALL sp_DeleteMenu(?)`, [id]);
    res.send({ message: "success" });
  } catch (error) {
    res.status(500).send(error.message);
  }
};
