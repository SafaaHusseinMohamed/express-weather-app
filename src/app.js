const express = require("express");
const app = express();
const path = require("path");
const port = process.env.PORT || 3000;
app.set("view engine", "hbs");

const viewurl = path.join(__dirname, "../temp1/views");
app.set("views", viewurl);
const x = path.join(__dirname, "../public");
app.use(express.static(x));

var hbs = require("hbs");



const geocode = require("./tools/geo");
const forcast = require("./tools/forcast");

app.get("/weather", (req, res) => {
  geocode(req.query.address, (error, data) => {
    forcast(data.latitude, data.longtitude, (error, forcastdata) => {
      res.send({
    location: req.query.address,
        latitude: data.latitude,
        longtitude: data.longtitude,
        temp:forcastdata,
      });
    });
  });
});

app.get("/", (req, res) => {
  res.render("index", {
    title: "HOME",
    desc: "This is home page",
  });
});

app.listen(port, () => {
  console.log(`appp is lisening ${port}`);
});
