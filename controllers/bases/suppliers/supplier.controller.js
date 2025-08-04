import { pool } from "../../../config/db.js";

export const getSupplier = async (req, res) => {
  const id = req.params.id;
  try {
    const result = await pool.execute(`CALL sp_GetSupplier(?)`, [id]);
    res.send(result[0][0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const getSuppliers = async (req, res) => {
  try {
    const result = await pool.execute(`CALL sp_GetSuppliers`);
    res.send(result[0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const updateSupplier = async (req, res) => {
  let {
    psupplier_id,
    psupplier_code,
    psupplier_name,
    psupplier_name_en,
    psupplier_address,
    psupplier_address_en,
    pzipcode,
    pemail,
    pfax,
    ptel,
    pwebsite,
    pconnect_name,
    pconnect_tel,
    pconnect_email,
    pcredit_limit,
    pcredit_term,
    paccount_id,
    pcurrency_id,
    ptax_id,
    ptax_number,
    ppay_id,
    pbank_id,
    paccount_number,
    pbranch_id,
    psupplier_group_id,
    pcountry_id,
    pstatus,
  } = req.body;
  psupplier_id = req.body.supplier_id;
  psupplier_code = req.body.supplier_code;
  psupplier_name = req.body.supplier_name;
  psupplier_name_en = req.body.supplier_name_en;
  psupplier_address = req.body.supplier_address;
  pzipcode = req.body.zipcode;
  pemail = req.body.email;
  pfax = req.body.fax;
  ptel = req.body.tel;
  pwebsite = req.body.website;
  pconnect_name = req.body.connect_name;
  pconnect_tel = req.body.connect_tel;
  pconnect_email = req.body.connect_email;
  pcredit_limit = req.body.credit_limit;
  pcredit_term = req.body.credit_term;
  paccount_id = req.body.account_id;
  pcurrency_id = req.body.currency_id;
  ptax_id = req.body.tax_id;
  ptax_number = req.body.tax_number;
  ppay_id = req.body.pay_id;
  pbank_id = req.body.bank_id;
  paccount_number = req.body.account_number;
  pbranch_id = req.body.branch_id;
  psupplier_group_id = req.body.supplier_group_id;
  pcountry_id = req.body.country_id;
  pstatus = req.body.status;
  console.log(req.body);

  try {
    const result = await pool.execute(
      `CALL sp_UpdateSupplier(
      ?, ?, ?, ?, ?, ?, ?, ?, ?, ?,
      ?, ?, ?, ?, ?, ?, ?, ?, ?, ?,
      ?, ?, ?, ?, ?, ?)`,
      [
        psupplier_id,
        psupplier_code,
        psupplier_name,
        psupplier_name_en,
        psupplier_address,
        pzipcode,
        pemail,
        pfax,
        ptel,
        pwebsite,
        pconnect_name,
        pconnect_tel,
        pconnect_email,
        pcredit_limit,
        pcredit_term,
        paccount_id,
        pcurrency_id,
        ptax_id,
        ptax_number,
        ppay_id,
        pbank_id,
        paccount_number,
        pbranch_id,
        psupplier_group_id,
        pcountry_id,
        pstatus,
      ]
    );
    res.send(result[0][0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const deleteSupplier = async (req, res) => {
  const id = req.params.id;
  try {
    const result = await pool.execute(`CALL sp_DeleteSupplier(?)`, [id]);
    res.send({ message: "success" });
  } catch (error) {
    res.status(500).send(error.message);
  }
};
