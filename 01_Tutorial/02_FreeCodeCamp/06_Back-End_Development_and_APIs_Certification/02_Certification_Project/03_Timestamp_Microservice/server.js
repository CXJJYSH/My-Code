import express from "express";
import cors from "cors";

const app = express();

app.use(cors({ optionsSuccessStatus: 200 }));

app.use(express.static("public"));

app.get("/", (_req, res) => {
    res.sendFile(import.meta.dirname + "/views/index.html");
});

// Do not change code above this line

app.get("/api", (req, res) => {
    const date = new Date();

    res.json({
        unix: date.getTime(),
        utc: date.toUTCString()
    });
});

app.get("/api/:date", (req, res) => {
    const input = req.params.date;

    // 没有传入日期，使用当前时间
    const date = input
        ? /^\d+$/.test(input)
            ? new Date(Number(input))
            : new Date(input)
        : new Date();

    // 判断日期是否合法
    if (isNaN(date.getTime())) {
        return res.json({
            error: "Invalid Date"
        });
    }

    res.json({
        unix: date.getTime(),
        utc: date.toUTCString()
    });
});

// Do not change code below this line

const PORT = 8000;
const listener = app.listen(PORT, function () {
    console.log("Your app is listening on port " + listener.address().port);
});

// 2026.12.14 19:42