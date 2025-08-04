import PDFDocument from "pdfkit";
import { pool } from "../../../config/db.js";

export async function rentPdf(req, res, dataCallback, endCallback) {
  const doc = new PDFDocument({
    // A5 (419.53 x 595.28)
    size: "A4",
    fontSize: 11,
    margins: {
      top: 20,
      bottom: 50,
      left: 20,
      right: 20,
    },
  });

  doc.on("data", dataCallback);
  doc.on("end", endCallback);

  const titles = [
    { title: "ที่", left: 10, width: 70, align: "center" },
    { title: "เลขที่เอกสาร", left: 55, width: 100, align: "center" },
    { title: "วันที่เข้าพัก", left: 125, width: 100, align: "center" },
    { title: "ผู้เช่า", left: 245, width: 200, align: "center" },
    { title: "ค่าประกัน", left: 435, width: 100, align: "center" },
    { title: "ค่าเช่า", left: 490, width: 100, align: "center" },
  ];
  const ss = await generateRentBody();
  let top = 100;
  generateInnerPdf(doc, top, titles, ss);
  doc.end();
}

function generateInnerPdf(doc, top, tableRow, data) {
  let page = 1;
  generateHeader(doc); // Header
  generateTitle(doc, top); // Caption
  top = top + 30;
  generateTableRow(doc, top, tableRow);
  // generateHr(doc, tableStartPos + 45);
  page = generateBody(doc, top, page, tableRow, data);
  generateHr(doc, 720);
  doc
    .font("fonts/Sarabun-Regular.ttf")
    .fontSize(11)
    .text("รวมจำนวนเงิน  ", 50, 730, { align: "center", width: 500 });
  generatePage(doc, page);
  // generateFooter(doc);
}

function generateTitle(doc, top) {
  // Header Title
  doc
    .font("fonts/Sarabun-Regular.ttf")
    .fontSize(18)
    .text("รายงานการเช่า", 10, top - 10, {
      width: 600,
      align: "center",
    });
  // -------------------
}

export async function getRents() {
  try {
    const result = await pool.execute(`CALL sp_GetRents`);
    return result[0][0];
  } catch (error) {
    // res.status(500).send(error.message);
  }
}

export async function generateRentBody() {
  const ss = await getRents();
  return ss;
}

function generateHeader(doc) {
  doc
    .image("logo.png", 20, 15, { width: 90 })
    .fillColor("#444444")
    .font("fonts/Sarabun-Regular.ttf")
    .fontSize(18)
    // .text("บ้านปิ่นแก้ว", 110, 35)
    .fontSize(10)
    .text("บ้านปิ่นแก้ว", 200, 30, { align: "right" })
    .text("25/3 หมู่ 9 ต.รอบเวียง ", 200, 45, { align: "right" })
    .text("อ.เมือง จ.เชียงราย 57000", 200, 60, { align: "right" })
    .moveDown();
}

function generateTableRow(doc, top, tableRow) {
  generateHr(doc, top - 5);
  for (let i = 0; i < tableRow.length; i++) {
    doc
      .fillColor("black")
      .font("fonts/Sarabun-Regular.ttf")
      .fontSize(13)
      .text(tableRow[i].title, tableRow[i].left, top, {
        width: tableRow[i].width,
        align: tableRow[i].align,
      });
  }
  generateHr(doc, top + 20);
}

function generatePage(doc, page) {
  doc
    .font("fonts/Sarabun-Regular.ttf")
    .fontSize(10)
    .text("หน้าที่ " + page, 50, 750, { align: "center", width: 500 });
}

function generateFooter(doc) {
  doc
    .font("fonts/Sarabun-Regular.ttf")
    .fontSize(10)
    .text(
      "Payment is due within 15 days. Thank you for your business.",
      50,
      750,
      { align: "center", width: 500 }
    );
}

function generateHr(doc, y) {
  doc.strokeColor("#ddd").lineWidth(1).moveTo(30, y).lineTo(580, y).stroke();
}

function formatCurrency(cents) {
  return (cents / 1).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function formatDate(date) {
  const day = date.getDate();
  const month = date.getMonth() + 1;
  const year = date.getFullYear();

  return day + "/" + month + "/" + year;
}

function generateBody(doc, top, page, tableRow, data) {
  let index = 1;
  for (let i = 0; i < data.length; i++) {
    const item = data[i];
    index++;
    if (index > 10) {
      generateHr(doc, top + 30);
      generatePage(doc, page);
      index = 0;
      page++;
      top = 20;

      doc.addPage();
      // New Page
      top = 100;
      generateHeader(doc); // Header
      generateTitle(doc, top); // Caption
      top = top + 30;
      generateTableRow(doc, top, tableRow);
      // -----------
    }
    top = top + 30;
    generateTableBody(
      doc,
      top,
      i,
      item.DocumentNo,
      formatDate(item.InDate),
      item.CustomerName,
      formatCurrency(item.Pawn),
      formatCurrency(item.Rent)
    );
  }
  return page;
}

function generateTableBody(doc, y, c1, c2, c3, c4, c5, c6) {
  doc
    .font("fonts/Sarabun-Regular.ttf")
    .fontSize(11)
    .text(c1 + 1, 40, y)
    .text(c2, 70, y)
    .text(c3, 150, y)
    .text(c4, 210, y)
    .text(c5, 460, y)
    .text(c6, 520, y);
}
