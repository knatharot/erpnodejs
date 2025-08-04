import fs from "fs";
import PDFDocument from "pdfkit";
import { pool } from "../../../config/db.js";

export async function invoicePdf(req, res, dataCallback, endCallback) {
  let tests = req.query.id;
  let numberArray = [];
  if (tests > 0) {
    numberArray.push(tests);
    tests = numberArray;
  }

  const doc = new PDFDocument({
    // A5 (419.53 x 595.28)
    size: "A5",
    fontSize: 11,
    layout: "landscape",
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
    { title: "ลำดับที่", left: 0, width: 100, align: "center" },
    { title: "รายการ", left: 50, width: 200, align: "center" },
    { title: "จดครั้งก่อน", left: 170, width: 200, align: "center" },
    { title: "จดครั้งสุดท้าย", left: 245, width: 200, align: "center" },
    { title: "หน่วยที่ใช้", left: 310, width: 200, align: "center" },
    { title: "ราคาต่อหน่วย", left: 375, width: 200, align: "center" },
    { title: "จำนวนเงิน", left: 450, width: 200, align: "center" },
  ];

  for (let i = 0; i <= tests.length; i++) {
    console.log("ID : ", tests[i]);

    let top = 100;
    // Header Title
    doc
      .font("fonts/Sarabun-Regular.ttf")
      .fontSize(18)
      .text("ใบแจ้งหนี้", 10, top - 10, {
        width: 600,
        align: "center",
      });
    // -------------------
    top = top + 30;
    const cust = await getInvoice(tests[i]);

    if (cust) {
      doc
        .font("fonts/Sarabun-Regular.ttf")
        .fontSize(14)
        .text("ผู้เช่าห้องพัก : " + cust.CustomerName, 30, top, {
          width: 600,
          align: "left",
        });
      doc
        .font("fonts/Sarabun-Regular.ttf")
        .fontSize(14)
        .text("วันที่แจ้งหนี้ : " + formatDate(cust.InvoiceDate), 380, top, {
          width: 200,
          align: "right",
        });
      generateHr(doc, top + 30);
      top = top + 35;
      // Title
      generateTitle(doc, top, titles);
      const ss = await generateInvoiceBody(tests[i]);
      let sum = 0;
      ss.map((item, no) => {
        doc.font("fonts/Sarabun-Regular.ttf").text(no + 1, 40, top + 30, {
          width: 40,
          align: "left",
        });
        doc
          .font("fonts/Sarabun-Regular.ttf")
          .text(item.ExpenseName, 70, top + 30, {
            width: 200,
            align: "left",
          });
        doc
          .font("fonts/Sarabun-Regular.ttf")
          .text(formatCurrency(item.BMeterQty), 190, top + 30, {
            width: 100,
            align: "right",
          });
        doc
          .font("fonts/Sarabun-Regular.ttf")
          .text(formatCurrency(item.MeterQty), 270, top + 30, {
            width: 100,
            align: "right",
          });
        doc
          .font("fonts/Sarabun-Regular.ttf")
          .text(formatCurrency(item.MeterQty - item.BMeterQty), 320, top + 30, {
            width: 100,
            align: "right",
          });
        doc
          .font("fonts/Sarabun-Regular.ttf")
          .text(formatCurrency(item.Price), 400, top + 30, {
            width: 100,
            align: "right",
          });
        const total =
          item.Price * (item.MeterQty - item.BMeterQty) === 0
            ? item.Price
            : item.Price * (item.MeterQty - item.BMeterQty);

        doc
          .font("fonts/Sarabun-Regular.ttf")
          .text(formatCurrency(total), 470, top + 30, {
            width: 100,
            align: "right",
          });

        doc.moveDown(1);
        top = top + 30;
        sum = sum + total;
      });
      generateHr(doc, top + 20);
      doc.font("fonts/Sarabun-Regular.ttf").text("รวมจำนวนเงิน", 70, top + 30, {
        width: 200,
        align: "left",
      });
      doc
        .font("fonts/Sarabun-Regular.ttf")
        .text(formatCurrency(sum), 470, top + 30, {
          width: 100,
          align: "right",
        });
      generateHr(doc, top + 50);
      if (i < tests.length - 1) doc.addPage();
    }
  }
  doc.end();
}

export async function getInvoiceDetails(id) {
  try {
    const result = await pool.execute(`CALL sp_GetInvoiceDetails(?)`, [id]);
    return result[0][0];
  } catch (error) {
    return "";
  }
}

export async function getInvoice(id) {
  try {
    const result = await pool.execute(`CALL sp_GetInvoice(?)`, [id]);
    return result[0][0][0];
  } catch (error) {
    return "";
  }
}

export async function generateInvoiceBody(id) {
  const ss = await getInvoiceDetails(id);
  return ss;
}

function generateHeader(doc) {
  doc
    .image("logo.png", 20, 15, { width: 90 })
    .fillColor("#444444")
    .fontSize(18)
    .text("บ้านปิ่นแก้ว", 110, 35)
    .fontSize(10)
    .text("บ้านปิ่นแก้ว", 200, 30, { align: "right" })
    .text("25/3 หมู่ 9 ต.รอบเวียง ", 200, 45, { align: "right" })
    .text("อ.เมือง จ.เชียงราย 57000", 200, 60, { align: "right" })
    .moveDown();
}

function generateCustomerInformation(doc, invoice) {
  doc.fillColor("#444444").fontSize(20).text("Invoice", 50, 160);

  generateHr(doc, 185);

  const customerInformationTop = 200;

  doc
    .fontSize(10)
    .text("Invoice Number:", 50, customerInformationTop)
    .font("Helvetica-Bold")
    .text(invoice.invoice_nr, 150, customerInformationTop)
    .font("Helvetica")
    .text("Invoice Date:", 50, customerInformationTop + 15)
    .text(formatDate(new Date()), 150, customerInformationTop + 15)
    .text("Balance Due:", 50, customerInformationTop + 30)
    // .text(
    //   formatCurrency(invoice.subtotal - invoice.paid),
    //   150,
    //   customerInformationTop + 30
    // )

    .font("Helvetica-Bold")
    .text(invoice.shipping.name, 300, customerInformationTop)
    .font("Helvetica")
    .text(invoice.shipping.address, 300, customerInformationTop + 15)
    .text(
      invoice.shipping.city +
        ", " +
        invoice.shipping.state +
        ", " +
        invoice.shipping.country,
      300,
      customerInformationTop + 30
    )
    .moveDown();

  generateHr(doc, 252);
}

function generateTitle(doc, top, title_head) {
  generateHeader(doc);
  // generateCustomerInformation(doc, invoice_header);

  // Title
  for (let i = 0; i < title_head.length; i++) {
    doc
      .fillColor("black")
      .font("fonts/Sarabun-Regular.ttf")
      .fontSize(13)
      .text(title_head[i].title, title_head[i].left, top, {
        width: title_head[i].width,
        align: title_head[i].align,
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
