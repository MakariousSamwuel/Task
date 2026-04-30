const yargs = require("yargs");
const data10 = require("./data10");

yargs.command({
  command: "add",
  describe: "to add a person",
  builder: {
    id: {
      describe: "person id",
      demandOption: true,
      type: "number"
    },
    fname: {
      describe: "first name",
      demandOption: true,
      type: "string"
    },
    lname: {
      describe: "last name",
      demandOption: true,
      type: "string"
    },
    city: {
      describe: "city",
      demandOption: true,
      type: "string"
    },
    age: {
      describe: "age",
      demandOption: true,
      type: "number"
    }
  },
  handler: (x) => {
    data10.addPerson(x.id, x.fname, x.lname, x.city, x.age);
  }
});

yargs.command({
  command: "delete",
  describe: "to delete a person",
  builder: {
    id: {
      describe: "person id",
      demandOption: true,
      type: "number"
    }
  },
  handler: (x) => {
    data10.deleteData(x.id);
  }
});

yargs.command({
  command: "read",
  describe: "to read a person",
  builder: {
    id: {
      describe: "person id",
      demandOption: true,
      type: "number"
    }
  },
  handler: (x) => {
    data10.readData(x.id);
  }
});

yargs.command({
  command: "list",
  describe: "to list people ",
  handler: () => {
    data10.listData();
  }
});

yargs.command({
  command: "deleteAll",
  describe: "to delete  people",
  handler: () => {
    data10.deleteAll();
  }
});

yargs.parse();