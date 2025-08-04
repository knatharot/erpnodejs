import express from "express";
import dotenv from "dotenv";
import colors from "colors";
import cors from "cors";
import bodyParser from "body-parser";
import path from "path";
import { dirname } from "path"; // Import dirname from path
import { fileURLToPath } from "url"; // Import fileURLToPath

// Constructing __dirname equivalent for ES Modules ---
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
// End of __dirname equivalent ---

// configurations
dotenv.config();

const app = express();

app.use(function (req, res, next) {
  res.setHeader("Access-Control-Allow-Origin", "*"); //หรือใส่แค่เฉพาะ domain ที่ต้องการได้
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  res.setHeader("Access-Control-Allow-Credentials", true);
  next();
});

// middleware
app.use(express.json());
app.use(cors());
app.use(bodyParser.json());

// Folder static
app.use(express.static(path.join(__dirname, "public")));

// Routers --------------------------
// menu
import menuRouter from "./routes/bases/menus/menu.routes.js";
import menuDetailRouter from "./routes/bases/menus/menu.detail.routes.js";

// bases
import accountGroupRouter from "./routes/bases/accounts/account.routes.js";
import accountRouter from "./routes/bases/accounts/account.group.routes.js";
import bankRouter from "./routes/bases/accounts/bank.routes.js";
import branchRouter from "./routes/bases/accounts/branch.routes.js";
import companyRouter from "./routes/bases/accounts/company.routes.js";
import countryRouter from "./routes/bases/accounts/country.routes.js";
import currencyRouter from "./routes/bases/accounts/currency.routes.js";
import customerGroupRouter from "./routes/bases/customers/customer.group.routes.js";
import customerRouter from "./routes/bases/customers/customer.routes.js";
import departmentRouter from "./routes/bases/employees/department.routes.js";
import enducationRouter from "./routes/bases/employees/education.routes.js";
import employeeRouter from "./routes/bases/employees/employee.routes.js";
import nationalityRouter from "./routes/bases/employees/nationality.routes.js";
import payRouter from "./routes/bases/accounts/pay.routes.js";
import positionRouter from "./routes/bases/employees/position.routes.js";
import productGroupRouter from "./routes/bases/products/product.group.routes.js";
import productTypeRouter from "./routes/bases/products/product.type.routes.js";
import productUnitRouter from "./routes/bases/products/product.unit.routes.js";
import productRouter from "./routes/bases/products/product.routes.js";
import reportRouter from "./routes/bases/reports/report.routes.js";
import supplierGroupRouter from "./routes/bases/suppliers/supplier.group.routes.js";
import supplierRouter from "./routes/bases/suppliers/supplier.routes.js";
import taxRouter from "./routes/bases/accounts/tax.routes.js";
import unitRouter from "./routes/bases/products/unit.routes.js";
import warehouseRouter from "./routes/bases/products/warehouse.routes.js";
import reportGroupRouter from "./routes/bases/reports/report.group.routes.js";
import userRouter from "./routes/bases/employees/user.routes.js";

// reports
import pdfKitRouter from "./routes/reports/pdfkit.routes.js";

// secures
import authRouter from "./routes/secures/auth.routes.js";
import secureRouter from "./routes/secures/secure.routes.js";

// images
import uploadRouter from "./routes/images/upload.routes.js";

// files

// purchases
import purchaseRequestRouter from "./routes/purchases/purchase.request.routes.js";
import purchaseRequestDetailRouter from "./routes/purchases/purchase.request.detail.routes.js";
import purchaseOrderRouter from "./routes/purchases/purchase.order.routes.js";
import purchaseOrderDetailRouter from "./routes/purchases/purchase.order.detail.routes.js";

// inventories
// sales
// utilities
import utilityRouter from "./routes/utilities/utility.routes.js";

// Routes --------------------------
// menu
app.use("/api", menuRouter);
app.use("/api", menuDetailRouter);

// bases
app.use("/api", accountGroupRouter);
app.use("/api", accountRouter);
app.use("/api", bankRouter);
app.use("/api", branchRouter);
app.use("/api", companyRouter);
app.use("/api", countryRouter);
app.use("/api", currencyRouter);
app.use("/api", customerGroupRouter);
app.use("/api", customerRouter);
app.use("/api", departmentRouter);
app.use("/api", enducationRouter);
app.use("/api", employeeRouter);
app.use("/api", nationalityRouter);
app.use("/api", payRouter);
app.use("/api", positionRouter);
app.use("/api", productGroupRouter);
app.use("/api", productTypeRouter);
app.use("/api", productUnitRouter);
app.use("/api", productRouter);
app.use("/api", supplierGroupRouter);
app.use("/api", supplierRouter);
app.use("/api", taxRouter);
app.use("/api", unitRouter);
app.use("/api", warehouseRouter);
app.use("/api", reportRouter);
app.use("/api", reportGroupRouter);
app.use("/api", userRouter);

// secures
app.use("/api", authRouter);
app.use("/api", secureRouter);

// reports
app.use("/api", pdfKitRouter);

// images
app.use("/api", uploadRouter);

// purchases
app.use("/api", purchaseRequestRouter);
app.use("/api", purchaseRequestDetailRouter);
app.use("/api", purchaseOrderRouter);
app.use("/api", purchaseOrderDetailRouter);

// inventories
// sales
// utilities
app.use("/api", utilityRouter);

//port
const PORT = process.env.PORT || 8080;

//server
app.listen(PORT, () => {
  console.log(
    `Server is running on port: http://localhost:${PORT}`.bgMagenta.white
  );
});
