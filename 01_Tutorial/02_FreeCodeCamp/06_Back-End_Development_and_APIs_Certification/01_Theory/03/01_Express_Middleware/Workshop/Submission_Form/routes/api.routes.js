import { Router } from "express";

const router = Router();

router.get("/", (req, res) => {
    res.status(200).send("API is available!");
})

export default router;

router.get("/crash", (req, res, next) => {
    next(new Error("Database connection failed."))
})

router.get("/bad-request", (req, res, next) => {
    const err = new Error("Client-side data is missing.");
    err.status = 400;
    next(err);
})