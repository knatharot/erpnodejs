import { pool } from "../../../config/db.js";

export const getEmployee = async (req, res) => {
  const id = req.params.id;
  try {
    const result = await pool.execute(`CALL sp_GetEmployee(?)`, [id]);
    res.send(result[0][0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const getEmployees = async (req, res) => {
  try {
    const result = await pool.execute(`CALL sp_GetEmployees`);
    res.send(result[0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const updateEmployee = async (req, res) => {
  let {
    pemployee_id,
    pemployee_code,
    pemployee_name,
    pemployee_surname,
    pemployee_name_en,
    pemployee_surname_en,
    psex,
    pdepartment_id,
    pposition_id,
    pcompany_id,
    pemployee_address,
    pzipcode,
    pemail,
    pmobile,
    pbirthday,
    pstart_date,
    pfinish_date,
    peducation_id,
    pid_card_number,
    pid_card_start_date,
    pid_card_expire_date,
    pid_card_place,
    pbank_id,
    paccount_number,
    paccount_id,
    pnationality_id,
    pcountry_id,
    pimage_file_name,
    pstatus,
  } = req.body;
  pemployee_id = req.body.employee_id;
  pemployee_code = req.body.employee_code;
  pemployee_name = req.body.employee_name;
  pemployee_surname = req.body.employee_surname;
  pemployee_name_en = req.body.employee_name_en;
  pemployee_surname_en = req.body.employee_surname_en;
  psex = req.body.sex;
  pdepartment_id = parseInt(req.body.department_id);
  pposition_id = parseInt(req.body.position_id);
  pcompany_id = parseInt(req.body.company_id);
  pemployee_address = req.body.employee_address;
  pzipcode = req.body.zipcode;
  pemail = req.body.email;
  pmobile = req.body.mobile;
  pbirthday = new Date(req.body.birthday);
  pstart_date = new Date(req.body.start_date);
  pfinish_date = new Date(req.body.finish_date);
  peducation_id = parseInt(req.body.education_id);
  pid_card_number = req.body.id_card_number;
  pid_card_start_date = new Date(req.body.id_card_start_date);
  pid_card_expire_date = new Date(req.body.id_card_expire_date);
  pid_card_place = req.body.id_card_place;
  pbank_id = parseInt(req.body.bank_id);
  paccount_number = req.body.account_number;
  paccount_id = parseInt(req.body.account_id);
  pnationality_id = parseInt(req.body.nationality_id);
  pcountry_id = parseInt(req.body.country_id);
  pimage_file_name = req.body.image_file_name;
  pstatus = req.body.status;

  try {
    const result = await pool.execute(
      `CALL sp_UpdateEmployee(
      ?, ?, ?, ?, ?, ?, ?, ?, ?, ?,
      ?, ?, ?, ?, ?, ?, ?, ?, ?, ?,
      ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        pemployee_id,
        pemployee_code,
        pemployee_name,
        pemployee_surname,
        pemployee_name_en,
        pemployee_surname_en,
        pemployee_address,
        pzipcode,
        pemail,
        pmobile,
        pbirthday,
        pstart_date,
        pfinish_date,
        pid_card_number,
        pid_card_start_date,
        pid_card_expire_date,
        pid_card_place,
        psex,
        peducation_id,
        pdepartment_id,
        pposition_id,
        pcompany_id,
        pbank_id,
        paccount_number,
        paccount_id,
        pnationality_id,
        pcountry_id,
        pimage_file_name,
        pstatus,
      ]
    );
    res.send(result[0][0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const deleteEmployee = async (req, res) => {
  const id = req.params.id;
  try {
    const result = await pool.execute(`CALL sp_DeleteEmployee(?)`, [id]);
    res.send({ message: "success" });
  } catch (error) {
    res.status(500).send(error.message);
  }
};
