import fs from "fs";
import PDFDocument from "pdfkit";
import { pool } from "../../config/db.js";

export async function invoicePdf(dataCallback, endCallback) {
  const doc = new PDFDocument({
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
    { title: "ลำดับที่", left: 0, width: 100, align: "center" },
    { title: "รายการ", left: 50, width: 200, align: "center" },
    { title: "จดครั้งก่อน", left: 170, width: 200, align: "center" },
    { title: "จดครั้งสุดท้าย", left: 245, width: 200, align: "center" },
    { title: "หน่วยที่ใช้", left: 310, width: 200, align: "center" },
    { title: "ราคาต่อหน่วย", left: 375, width: 200, align: "center" },
    { title: "จำนวนเงิน", left: 450, width: 200, align: "center" },
  ];
  let top = 100;

  generateTitle(doc, top, titles);
  const ss = await generateInvoiceBody();
  ss.map((item, no) => {
    doc
      .font("fonts/Sarabun-Regular.ttf")
      // .fontSize(11)
      .text(no + 1, 40, top + 30, {
        width: 40,
        align: "left",
      });
    doc
      .font("fonts/Sarabun-Regular.ttf")
      .fontSize(12)
      .text(item.ExpenseName, 70, top + 30, {
        width: 200,
        align: "left",
      });
    doc
      .font("fonts/Sarabun-Regular.ttf")
      .fontSize(11)
      .text(
        item.BMeterQty.toLocaleString(undefined, {
          maximumFractionDigits: 2,
          minimumFractionDigits: 2,
        }),
        190,
        top + 30,
        {
          width: 100,
          align: "right",
        }
      );
    doc
      .font("fonts/Sarabun-Regular.ttf")
      // .fontSize(11)
      .text(
        item.MeterQty.toLocaleString(undefined, {
          maximumFractionDigits: 2,
          minimumFractionDigits: 2,
        }),
        270,
        top + 30,
        {
          width: 100,
          align: "right",
        }
      );
    doc
      .font("fonts/Sarabun-Regular.ttf")
      // .fontSize(11)
      .text(
        (item.MeterQty - item.BMeterQty).toLocaleString(undefined, {
          maximumFractionDigits: 2,
          minimumFractionDigits: 2,
        }),
        320,
        top + 30,
        {
          width: 100,
          align: "right",
        }
      );
    doc
      .font("fonts/Sarabun-Regular.ttf")
      // .fontSize(11)
      .text(
        item.Price.toLocaleString(undefined, {
          maximumFractionDigits: 2,
          minimumFractionDigits: 2,
        }),
        400,
        top + 30,
        {
          width: 100,
          align: "right",
        }
      );
    const total =
      item.Price * (item.MeterQty - item.BMeterQty) === 0
        ? item.Price
        : item.Price * (item.MeterQty - item.BMeterQty);

    doc
      .font("fonts/Sarabun-Regular.ttf")
      // .fontSize(11)
      .text(
        total.toLocaleString(undefined, {
          maximumFractionDigits: 2,
          minimumFractionDigits: 2,
        }),
        470,
        top + 30,
        {
          width: 100,
          align: "right",
        }
      );

    doc.moveDown(1);
    top = top + 30;
  });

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

export async function generateInvoiceBody() {
  const ss = await getInvoiceDetails(14);
  return ss;
}

export function salePdf(invoice_header, invoice, dataCallback, endCallback) {
  const doc = new PDFDocument({ size: "A4", margin: 50 });

  doc.on("data", dataCallback);
  doc.on("end", endCallback);

  // doc
  //   .font("fonts/Sarabun-Regular.ttf")
  //   .fontSize(25)
  //   .text("Mr.Natharot Klinchan");
  // doc
  //   .font("fonts/Sarabun-Regular.ttf")
  //   .fontSize(15)
  //   .text("รายงานการขายประจำวัน");
  // doc.addPage();
  // doc
  //   .font("fonts/Sarabun-Regular.ttf")
  //   .fontSize(15)
  //   .text("รายงานการขายประจำวัน หน้า 2");

  generateHeader(doc, invoice_header);
  generateCustomerInformation(doc, invoice);
  generateInvoiceTable(doc, invoice);
  generateFooter(doc);

  doc.end();
}

export async function salePdf1(dataCallback, endCallback) {
  let url = "http://localhost:8080/api/sale.rpt.sales";
  const json = await fetch(url).then((res) => res.json());

  const doc = new PDFTableDocument({ margin: 30, size: "A4" });

  doc.on("data", dataCallback);
  doc.on("end", endCallback);

  // -----------------------------------------------------------------------------------------------------
  // Complex Table with Object
  // -----------------------------------------------------------------------------------------------------
  // A4 595.28 x 841.89 (portrait) (about width sizes)
  const headerProps = {
    headerAlign: "center",
    headerColor: "cyan",
    headerOpacity: 1,
    renderer: null,
  };
  const table = {
    title: "Title",
    subtitle: "Subtitle",
    headers: [
      {
        label: "ที่",
        property: "No",
        width: 30,
        ...headerProps,
        align: "left",
        // headerAlign: "center",
        renderer: (value, indexColumn, indexRow, row) => {
          return `${indexRow + 1}`;
        },
      },
      {
        label: "รายการอาหาร",
        property: "FoodName",
        width: 200,
        ...headerProps,
        align: "left",
        // headerAlign: "center",
        renderer: null,
      },

      {
        label: "ราคา",
        property: "Price",
        width: 100,
        ...headerProps,
        align: "right",
        // headerAlign: "center",
        renderer: (value, indexColumn, indexRow, row) => {
          return `${Number(value).toLocaleString("en-US", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}`;
        },
      },
      {
        label: "จำนวน",
        property: "Qty",
        width: 80,
        ...headerProps,
        align: "right",
        // headerAlign: "center",
        renderer: (value, indexColumn, indexRow, row) => {
          return `${Number(value).toLocaleString("en-US", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}`;
        },
      },
    ],
    datas: json,
    options: {
      width: 500, // {Number} default: undefined // A4 595.28 x 841.89 (portrait) (about width sizes)
      x: 0, // {Number} default: undefined | doc.x
      y: 0, // {Number} default: undefined | doc.y
      columnSpacing: 5, // {Number} default: 5
      //   padding: 2,
      // divider: {
      //   header: { disabled: true },
      //   horizontal: { disabled: true },

      // },
    },
  };

  await doc.table(table, {
    prepareHeader: () => doc.font("fonts/Sarabun-Regular.ttf").fontSize(14),
    prepareRow: (row, indexColumn, indexRow, rectRow) =>
      doc.font("fonts/Sarabun-Regular.ttf").fontSize(14),

    //   indexColumn === 0 &&
    //     doc.addBackground(rectRow, indexRow % 2 ? "blue" : "green", 0.15);
  });
  //   doc.text("This is a footer", 20, doc.page.height - 50, {
  //     lineBreak: false,
  //   });

  //   doc.moveDown(1);

  //   const tableArrayColor = {
  //     headers: ["Country", "Conversion rate", "Trend"],
  //     rows: [
  //       ["Switzerland", "12%", "+1.12%"],
  //       ["France", "67%", "-0.98%"],
  //       ["Brazil", "88%", "2.77%"],
  //     ],
  //   };
  //   doc.table(tableArrayColor, {
  //     width: 400,
  //     x: 150,
  //     columnsSize: [200, 100, 100],

  //     prepareRow: (row, indexColumn, indexRow, rectRow) => {
  //       doc.font("Helvetica").fontSize(10);
  //       indexColumn === 0 &&
  //         doc.addBackground(rectRow, indexRow % 2 ? "red" : "green", 0.5);
  //     },
  //   }); // A4 595.28 x 841.89 (portrait) (about width sizes)

  // if your run express.js server:
  // HTTP response only to show pdf
  // doc.pipe(res);

  // done
  doc.end();
}

export function createInvoice(
  invoice,
  invoice_header,
  titles,
  path,
  dataCallback,
  endCallback
) {
  let doc = new PDFDocument({ size: "A4", margin: 50 });
  doc.on("data", dataCallback);
  doc.on("end", endCallback);

  generateInvoiceTable(doc, invoice, invoice_header, titles);
  generateFooter(doc);

  doc.end();
  doc.pipe(fs.createWriteStream(path));
}

function generateHeader(doc) {
  doc
    .image("logo.png", 20, 15, { width: 50 })
    .fillColor("#444444")
    .fontSize(20)
    .text("ACME Inc.", 80, 30)
    .fontSize(10)
    .text("ACME Inc.", 200, 30, { align: "right" })
    .text("123 Main Street", 200, 45, { align: "right" })
    .text("New York, NY, 10025", 200, 60, { align: "right" })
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
  doc.font("Helvetica-Bold");
  // Title
  for (let i = 0; i < title_head.length; i++) {
    doc
      .font("fonts/Sarabun-Regular.ttf")
      .fontSize(13)
      .text(title_head[i].title, title_head[i].left, top, {
        width: title_head[i].width,
        align: title_head[i].align,
      });
  }
  generateHr(doc, top + 20);
}

function generateInvoiceTable(doc, invoice, invoice_header, title) {
  let i;
  let invoiceTableTop = 270;

  generateTitle(doc, invoiceTableTop, invoice_header, title);

  doc.font("Helvetica");
  let index = 0;
  let page = 1;
  for (i = 0; i < invoice.length; i++) {
    const item = invoice[i];
    let position = invoiceTableTop + (index + 1) * 30;

    index++;
    if (position > 650) {
      index = 0;
      invoiceTableTop = 270;
      generatePage(doc, page);
      page++;
      doc.addPage();
      generateTitle(doc, invoiceTableTop, invoice_header, title);
      position = invoiceTableTop + (index + 1) * 30;
      index++;
    }
    generateTableRow(
      doc,
      position,
      i + 1,
      item,
      // item.FoodName,
      // formatCurrency(item.Qty),
      // formatCurrency(item.Price),
      // formatCurrency(item.Price * item.Qty),
      // item.item,
      // item.description,
      // formatCurrency(item.amount / item.quantity),
      // item.quantity,
      // formatCurrency(item.amount)
      title
    );

    generateHr(doc, position + 20);
  }

  // const subtotalPosition = invoiceTableTop + (i + 1) * 30;
  // generateTableRow(
  //   doc,
  //   subtotalPosition,
  //   "",
  //   "",
  //   "Subtotal",
  //   "",
  //   formatCurrency(invoice.subtotal)
  // );

  // const paidToDatePosition = subtotalPosition + 20;
  // generateTableRow(
  //   doc,
  //   paidToDatePosition,
  //   "",
  //   "",
  //   "Paid To Date",
  //   "",
  //   formatCurrency(invoice.paid)
  // );

  // const duePosition = paidToDatePosition + 25;
  // doc.font("Helvetica-Bold");
  // generateTableRow(
  //   doc,
  //   duePosition,
  //   "",
  //   "",
  //   "Balance Due",
  //   "",
  //   formatCurrency(invoice.subtotal - invoice.paid)
  // );
  // doc.font("Helvetica");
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

function generateTableRow(doc, y, no, invoice, title) {
  // , no, name, qty, price, lineTotal, title) {
  let i = 0;

  // for (i = 0; i < title[0].title.length; i++) {
  //   doc
  //     .font("fonts/Sarabun-Regular.ttf")
  //     .fontSize(12)
  //     .text(title[0].title[i], title[0].x[i], y, {
  //       align: title[0].align,
  //     });
  // }

  // doc
  //   .font("fonts/Sarabun-Regular.ttf")
  //   .fontSize(12)
  //   .text(no, 50, y)
  //   .text(name, 150, y)
  //   .text(qty, 280, y, { width: 90, align: "right" })
  //   .text(price, 370, y, { width: 90, align: "right" })
  //   .text(lineTotal, 0, y, { align: "right" });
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

  return year + "/" + month + "/" + day;
}
