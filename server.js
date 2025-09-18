import dotenv from "dotenv";
import express from "express";
import { categoriesServices } from "./services/index.js";
import { CustomError } from "./errors/error.js";

dotenv.config();

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const PORT = process.env.PORT || 3000;

app.get("/categories", (req, res) => {
  const response = categoriesServices.getAllCategories();
  res.json(response);
});

app.get("/categories/:id", (req, res, next) => {
  try {
    const { id } = req.params;
    if (!id) throw new CustomError("ID is required", 400);
    if (isNaN(id)) throw new CustomError("ID must be a number", 400);

    const response = categoriesServices.getCategoryById(parseInt(id));

    if (!response) throw new CustomError("Category not found", 404);
    res.json(response);
  } catch (err) {
    next(err);
  }
});

app.use((err, req, res, next) => {
  if (err instanceof CustomError) {
    return res.status(err.status).json({ error: err.message });
  }
  res.status(500).json({ error: "Internal Server Error" });
});

app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
