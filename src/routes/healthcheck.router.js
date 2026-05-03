import app from "../app.js";

app.get("/healthcheck", (req, res) => {
  res.status(200);
  res.json({
    status: "ok",
  });
});
