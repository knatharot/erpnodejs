import { pool } from "../../../config/db.js";

export const getCompany = async (req, res) => {
  const id = req.params.id;
  try {
    const result = await pool.execute(`CALL sp_GetCompany(?)`, [id]);
    res.send(result[0][0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const getCompanies = async (req, res) => {
  try {
    const result = await pool.execute(`CALL sp_GetCompanies`);
    res.send(result[0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const updateCompany = async (req, res) => {
  let {
    pcompany_id,
    pcompany_code,
    pcompany_name,
    pcompany_name_en,
    pcompany_address,
    pzipcode,
    pdescription,
    ptel,
    pfax,
    pcountry_id,
    ptax_id,
    ptax_number,
    pstart_date,
    pstatus,
  } = req.body;
  pcompany_id = req.body.company_id;
  pcompany_code = req.body.company_code;
  pcompany_name = req.body.company_name;
  pcompany_name_en = req.body.company_name_en;
  pcompany_address = req.body.company_address;
  pzipcode = req.body.zipcode;
  pdescription = req.body.description;
  ptel = req.body.tel;
  pfax = req.body.fax;
  pcountry_id = req.body.country_id;
  ptax_id = req.body.tax_id;
  ptax_number = req.body.tax_number;
  pstart_date = new Date(req.body.start_date);
  pstatus = req.body.status;
  console.log(req.body);

  try {
    const result = await pool.execute(
      `CALL sp_UpdateCompany(
      ?, ?, ?, ?, ?, ?, ?, ?, ?, ?,
      ?, ?, ?, ?)`,
      [
        pcompany_id,
        pcompany_code,
        pcompany_name,
        pcompany_name_en,
        pcompany_address,
        pzipcode,
        pdescription,
        ptel,
        pfax,
        pcountry_id,
        ptax_id,
        ptax_number,
        pstart_date,
        pstatus,
      ]
    );
    res.send(result[0][0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const deleteCompany = async (req, res) => {
  const id = req.params.id;
  try {
    const result = await pool.execute(`CALL sp_DeleteCompany(?)`, [id]);
    res.send({ message: "success" });
  } catch (error) {
    res.status(500).send(error.message);
  }
};
