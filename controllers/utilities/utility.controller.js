import { pool } from "../../config/db.js";
import generatePayload from "promptpay-qr";
import QRCode from "qrcode";

export const updateStatus = async (req, res) => {
  let { ptableName, pprimaryKey, pstatus, pid } = req.body;
  ptableName = req.body.tableName;
  pprimaryKey = req.body.primaryKey;
  pstatus = req.body.status;
  pid = req.body.id;

  try {
    const result = await pool.execute(`CALL sp_UpdateStatus(?, ?, ?, ?)`, [
      ptableName,
      pprimaryKey,
      pstatus,
      pid,
    ]);
    res.send(result[0][0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const getDocumentNo = async (req, res) => {
  const documentNo = req.params.documentNo;
  try {
    const [result] = await pool.execute(`CALL sp_GetDocumentNo(?)`, [
      documentNo,
    ]);

    res.send(result[0][0]);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

export const getPromptPayQRCode = async (req, res) => {
  const amount = req.body.amount;
  const mobileNumber = "0828884477";
  const payload = generatePayload(mobileNumber, { amount });
  const option = {
    color: {
      dark: "#000",
      light: "#fff",
    },
  };
  QRCode.toDataURL(payload, option, (err, url) => {
    if (err) {
      return res.status(400).json({
        RespCode: 400,
        RespMessage: "bad :" + err,
      });
    } else {
      return res.status(200).json({
        RespCode: 200,
        RespMessage: "good",
        Result: url,
      });
    }
  });
};
