import express from "express";
import fs from "fs";
import multer from "multer";
import { checkATS } from "../controllers/atsController.js";

const router = express.Router();

const upload = multer({
  dest: "uploads/",
  limits: {
    fileSize: 10 * 1024 * 1024,
  },
});

const uploadDocuments = upload.fields([
  {
    name: "resume",
    maxCount: 1,
  },
  {
    name: "jobDescription",
    maxCount: 1,
  },
]);

const removeUploadedFiles = async (files = []) => {
  await Promise.all(files.map(async (file) => {
    try {
      await fs.promises.unlink(file.path);
    } catch (error) {
      if (error.code !== "ENOENT") {
        console.error("Could not remove uploaded ATS file:", error);
      }
    }
  }));
};

router.post(
  "/check",
  (req, res, next) => {
    uploadDocuments(req, res, (error) => {
      if (error) {
        const files = Object.values(req.files || {}).flat();
        return removeUploadedFiles(files).finally(() => {
          const statusCode = error.code === "LIMIT_FILE_SIZE" ? 413 : 400;
          const message = error.code === "LIMIT_FILE_SIZE"
            ? "Each uploaded file must be 10 MB or smaller."
            : error.message;

          res.status(statusCode).json({
            success: false,
            message,
          });
        });
      }

      next();
    });
  },
  checkATS
);

export default router;