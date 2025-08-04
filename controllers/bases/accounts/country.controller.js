import { pool } from "../../../config/db.js";

export const getCountry = async (req, res) => {
  const id = req.params.id;
  try {
    const result = await pool.execute(`CALL sp_GetCountry(?)`, [id]);
    res.send(result[0][0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const getCountries = async (req, res) => {
  try {
    const result = await pool.execute(`CALL sp_GetCountries`);
    res.send(result[0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const updateCountry = async (req, res) => {
  let { pcountry_id, pcountry_code, pcountry_name, pcountry_name_en, pstatus } =
    req.body;
  pcountry_id = req.body.country_id;
  pcountry_code = req.body.country_code;
  pcountry_name = req.body.country_name;
  pcountry_name_en = req.body.country_name_en;
  pstatus = req.body.status;

  try {
    const result = await pool.execute(`CALL sp_UpdateCountry(?, ?, ?, ?, ?)`, [
      pcountry_id,
      pcountry_code,
      pcountry_name,
      pcountry_name_en,
      pstatus,
    ]);
    res.send(result[0][0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const deleteCountry = async (req, res) => {
  const id = req.params.id;
  try {
    const result = await pool.execute(`CALL sp_DeleteCountry(?)`, [id]);
    res.send({ message: "success" });
  } catch (error) {
    res.status(500).send(error.message);
  }
};
