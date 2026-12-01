// A tiny web server. Elastic Beanstalk runs it with "npm start" on an EC2 instance.
import http from "node:http";
import fs from "node:fs";
import os from "node:os";
import { letterGrade } from "./grade.js";

const VERSION = "Version 2: now with A+";
const PORT = process.env.PORT || 8080;   // Beanstalk's nginx forwards port 80 to 8080
const page = fs.readFileSync(new URL("./public/index.html", import.meta.url), "utf8");

http.createServer((req, res) => {
  const url = new URL(req.url, "http://localhost");
  if (url.pathname === "/api/grade") {
    const score = Number(url.searchParams.get("score"));
    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(JSON.stringify({ score, grade: letterGrade(score), version: VERSION, server: os.hostname() }));
  }
  res.writeHead(200, { "Content-Type": "text/html" });
  res.end(page.replace("{{VERSION}}", VERSION).replace("{{SERVER}}", os.hostname()));
}).listen(PORT, () => console.log(`Listening on ${PORT}`));
