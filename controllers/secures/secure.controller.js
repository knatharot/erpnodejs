import { pool } from "../../config/db.js";

export const getSecureDistinct = async (req, res) => {
  const id = req.params.id;
  try {
    const result = await pool.execute(`CALL sp_GetSecureDistinct(?)`, [id]);
    res.send(result[0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const getSecures = async (req, res) => {
  try {
    const result = await pool.execute(`CALL sp_GetSecures()`);
    res.send(result[0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const getSecuresByUser = async (req, res) => {
  const id = req.params.id;
  try {
    const result = await pool.execute(`CALL sp_GetSecuresByUser(?)`, [id]);
    res.send(result[0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const updateSecure = async (req, res) => {
  let { psecure_id, puser_id, pmenu_detail_id, psecure_using } = "";
  psecure_id = req.body.secure_id;
  puser_id = req.body.user_id;
  pmenu_detail_id = req.body.menu_detail_id;
  psecure_using = req.body.secure_using;
  console.log(req.body);

  try {
    const result = await pool.execute(`CALL sp_UpdateSecure(?, ?, ?, ?)`, [
      psecure_id,
      puser_id,
      pmenu_detail_id,
      psecure_using,
    ]);
    res.send(result[0][0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const deleteSecureByUser = async (req, res) => {
  const id = req.params.id;
  try {
    const result = await pool.execute(`CALL sp_DeleteSecureByUser(?)`, [id]);
    res.send({ message: "success" });
  } catch (error) {
    res.status(500).send(error.message);
  }
};
