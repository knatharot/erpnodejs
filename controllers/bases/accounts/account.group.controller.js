import { pool } from "../../../config/db.js";

export const getAccountGroup = async (req, res) => {
  const id = req.params.id;
  try {
    const result = await pool.execute(`CALL sp_GetAccountGroup(?)`, [id]);
    res.send(result[0][0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const getAccountGroups = async (req, res) => {
  try {
    const result = await pool.execute(`CALL sp_GetAccountGroups`);
    res.send(result[0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const updateAccountGroup = async (req, res) => {
  let { paccount_group_id, paccount_group_code, paccount_group_name, pstatus } =
    req.body;
  paccount_group_id = req.body.account_group_id;
  paccount_group_code = req.body.account_group_code;
  paccount_group_name = req.body.account_group_name;
  pstatus = req.body.status;

  try {
    const result = await pool.execute(
      `CALL sp_UpdateAccountGroup(?, ?, ?, ?)`,
      [paccount_group_id, paccount_group_code, paccount_group_name, pstatus]
    );
    res.send(result[0][0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const deleteAccountGroup = async (req, res) => {
  const id = req.params.id;
  try {
    const result = await pool.execute(`CALL sp_DeleteAccountGroup(?)`, [id]);
    res.send({ message: "success" });
  } catch (error) {
    res.status(500).send(error.message);
  }
};
