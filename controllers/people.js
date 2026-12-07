let { people } = require("../data");

const getPeople = (req, res) => {
  res.status(200).json({ success: true, data: people });
};

const createPersonObject = (req, res) => {
  const { name } = req.body;
  if (!name) {
    res.status(400).json({
      success: false,
      msg: "Please provide a valid name, brother... bruh.. fuck",
    });
  }
  res.status(201).json({ success: true, person: name });
};

const createPostmanPersonObject = (req, res) => {
  const { name } = req.body;
  if (!name) {
    res.status(400).json({
      success: false,
      msg: "Please provide a valid name, brother... bruh.. fuck",
    });
  }
  res.status(201).json({ success: true, data: [...people, { name: name }] });
};

const editPerson = (req, res) => {
  const { id } = req.params;
  const { name } = req.body;
  let prevPerson;
  let person = people.find((person) => person.id == id).name;
  prevPerson = person;
  if (!person) {
    return res.status(404).json({
      success: false,
      msg: "Please provide an existing person, brother... bruh.. fuck",
    });
  }
  person = name;
  people.map((person) => {
    if (person.id == id) {
      person.name = name;
    }
    return person;
  });
  return res.send(`Hello ${person} who was before ${prevPerson}`);
};

const deletePerson = (req, res) => {
  let thePerson = people.find((person) => person.id == req.params.id);
  if (!thePerson) {
    return res.status(404).json({
      success: false,
      msg: "Please provide an existing person, brother... bruh.. fuck",
    });
  }
  const newPeople = people.filter((person) => person.id !== thePerson.id);
  res.status(201).json({ success: true, data: newPeople });
};

module.exports = {
  getPeople,
  createPersonObject,
  createPostmanPersonObject,
  editPerson,
  deletePerson,
};
