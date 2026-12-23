import express from "express";
import {
    getWatchlist,
    addMovie,
    updateMovie,
    deleteMovie
} from "../utils/db.js";

import { authenticate } from "../middleware/authenticate.js";
import { authorizeModification } from "../middleware/authorize.js";

const router = express.Router();

// 所有 watchlist 路由都需要登录
router.use(authenticate);

// GET：获取指定用户的电影列表
router.get("/:userId", (req, res) => {
    const { userId } = req.params;

    const watchlist = getWatchlist(Number(userId));

    if (watchlist === null) {
        return res.status(404).json({
            error: "User not found."
        });
    }

    res.status(200).json(watchlist);
});

// POST：添加电影
router.post("/:userId/movies", authorizeModification, (req, res) => {
    const { userId } = req.params;

    const movie = addMovie(Number(userId), req.body);

    if (movie === null) {
        return res.status(404).json({
            error: "User not found."
        });
    }

    res.status(201).json(movie);
});

// PUT：修改电影
router.put("/:userId/movies/:movieId", authorizeModification, (req, res) => {
    const { userId, movieId } = req.params;

    const movie = updateMovie(
        Number(userId),
        Number(movieId),
        req.body
    );

    if (movie === null) {
        return res.status(404).json({
            error: "Movie or user not found."
        });
    }

    res.status(200).json(movie);
});

// DELETE：删除电影
router.delete("/:userId/movies/:movieId", authorizeModification, (req, res) => {
    const { userId, movieId } = req.params;

    const result = deleteMovie(
        Number(userId),
        Number(movieId)
    );

    if (result === null) {
        return res.status(404).json({
            error: "Movie or user not found."
        });
    }

    res.status(200).json({
        message: "Movie deleted successfully."
    });
});

export default router;