import { pool } from "../../../config/db.js";

export const getAccount = async (req, res) => {
  const id = req.params.id;
  try {
    const result = await pool.execute(`CALL sp_GetAccount(?)`, [id]);
    res.send(result[0][0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const getAccounts = async (req, res) => {
  try {
    const result = await pool.execute(`CALL sp_GetAccounts`);
    res.send(result[0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const updateAccount = async (req, res) => {
  let {
    paccount_id,
    paccount_code,
    paccount_name,
    pdescription,
    paccount_group_id,
    pconfidential,
    pstatus,
  } = req.body;
  paccount_id = req.body.account_id;
  paccount_code = req.body.account_code;
  paccount_name = req.body.account_name;
  pdescription = req.body.description;
  paccount_group_id = req.body.account_group_id;
  pconfidential = parseInt(req.body.confidential);
  pstatus = req.body.status;
  console.log(req.body);

  try {
    const result = await pool.execute(
      `CALL sp_UpdateAccount(?, ?, ?, ?, ?, ?, ?)`,
      [
        paccount_id,
        paccount_code,
        paccount_name,
        pdescription,
        paccount_group_id,
        pconfidential,
        pstatus,
      ]
    );
    res.send(result[0][0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const deleteAccount = async (req, res) => {
  const id = req.params.id;
  try {
    const result = await pool.execute(`CALL sp_DeleteAccount(?)`, [id]);
    res.send({ message: "success" });
  } catch (error) {
    res.status(500).send(error.message);
  }
};
