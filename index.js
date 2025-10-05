const express = require('express');
const app = express();
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const authRoute = require("./routes/auth");
const userRoute = require("./routes/users");
const postRoute = require("./routes/post");
const categoryRoute = require("./routes/category");


dotenv.config();
app.use(express.json());


mongoose.connect(process.env.MONDO_URL, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    useCreateIndex: true,

}
).then(console.log("DB connected!!!!!"))
.catch(err=> console.log(err))

app.use("/api/auth", authRoute);
app.use("api/users", userRoute);
app.use("api/post", postRoute);
app.use("/api/categories", categoryRoute);


app.listen("5000", () => {
    console.log("Backend is running!!!");
});