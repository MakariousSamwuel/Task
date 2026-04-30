const fs = require("fs");

const loadInfo = () => {
  try {
    const dataJson = fs.readFileSync("data10.json", "utf8");
    return JSON.parse(dataJson);
  } catch {
    return [];
  }
};

const saveAllData = (allData) => {
  fs.writeFileSync("data10.json", JSON.stringify(allData, null, 2));
};

const addPerson = (id, fname, lname, city, age) => {
  const allData = loadInfo();

  if (allData.length >= 10) {
    console.log("ERROR: You can only store 10 people");
    return;
  }

  const duplicate = allData.find((obj) => obj.id == id);

  if (!duplicate) {
    allData.push({
      id,
      fname,
      lname,
      city,
      age
    });

    saveAllData(allData);
    console.log("Person added ");
  } else {
    console.log("ERROR");
  }
};

const deleteData = (id) => {
  const allData = loadInfo();

  const dataToKeep = allData.filter((obj) => obj.id != id);

  saveAllData(dataToKeep);

  console.log("Person deleted");
};

const readData = (id) => {
  const allData = loadInfo();

  const person = allData.find((obj) => obj.id == id);

  if (person) {
    console.log(
      person.fname + " " + person.lname,
      "-",
      person.city,
      "-",
      person.age
    );
  } else {
    console.log("ID NOT FOUND");
  }
};

const listData = () => {
  const allData = loadInfo();

  allData.forEach((obj) => {
    console.log(obj.fname + " " + obj.lname, "-", obj.city);
  });
};

const deleteAll = () => {
  saveAllData([]);
  console.log("All data delete");
};

module.exports = {
  addPerson,
  deleteData,
  readData,
  listData,
  deleteAll
};