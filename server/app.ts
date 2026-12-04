import express from "express";
import { fileURLToPath } from "node:url";
import applications from "./mail.js";

export const app = express();
app.disable("x-powered-by");
app.all("/api/applications", (req, res, next) => {
  void applications(req, res).catch(next);
});
app.get("/api/health", (_req, res) => { res.json({ ok: true }); });
app.use("/api", (_req, res) => { res.status(404).json({ error: "Not found" }); });
app.use(express.static(fileURLToPath(new URL("../dist/", import.meta.url))));
app.use((_req, res) => { res.status(404).send("Page not found"); });
