import { Router } from "express";
import {
  createInvoice,
  salePdf,
  salePdf1,
} from "../../controllers/reports/pdfkit.controller.js";
import { invoicePdf } from "../../controllers/reports/invoices/invoice.controller.js";
import { rentPdf } from "../../controllers/reports/rents/rent.controller.js";

const router = Router();

router.get("/invoice.pdf", (req, res) => {
  const stream = res.writeHead(200, {
    "Content-Type": "application/pdf",
    "Content-Disposition": "attachment; filename=invoice.pdf",
  });

  invoicePdf(
    req,
    res,
    (data) => stream.write(data),
    () => stream.end()
  );
});

router.get("/rent.pdf", (req, res) => {
  const stream = res.writeHead(200, {
    "Content-Type": "application/pdf",
    "Content-Disposition": "attachment; filename=rent.pdf",
  });

  rentPdf(
    req,
    res,
    (data) => stream.write(data),
    () => stream.end()
  );
});

router.get("/sale.pdf", async (req, res) => {
  const stream = res.writeHead(200, {
    "Content-Type": "application/pdf",
    "Content-Disposition": "attachment; filename=sale.pdf",
  });
  let url = "http://localhost:8080/api/sale.rpt.sales";
  const invoice = await fetch(url).then((res) => res.json());
  salePdf(
    invoice_header,
    invoice,
    (data) => stream.write(data),
    () => stream.end()
  );
});

router.get("/sale1.pdf", (req, res) => {
  const stream = res.writeHead(200, {
    "Content-Type": "application/pdf",
    "Content-Disposition": "attachment; filename=sale.pdf",
  });

  salePdf1(
    (data) => stream.write(data),
    () => stream.end()
  );
});

router.get("/invoice1.pdf", async (req, res) => {
  let url = "http://localhost:8080/api/sale.rpt.sales";
  const invoice = await fetch(url).then((res) => res.json());
  const titles = [
    {
      title: ["ที่", "รายละเอียด", "จำนวน", "ราคา", "รวมเงิน"],
      x: [50, 150, 340, 420, 500],
      align: ["center", "center", "center", "center", "center"],
    },
  ];

  const stream = res.writeHead(200, {
    "Content-Type": "application/pdf",
    "Content-Disposition": "attachment; filename=invoice.pdf",
  });
  createInvoice(
    invoice,
    invoice_header,
    titles,
    "invoice.pdf",
    (data) => stream.write(data),
    () => stream.end()
  );
});

export default router;
