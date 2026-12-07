const express = require("express");
const router = express.Router();
const {
  getPeople,
  createPersonObject,
  createPostmanPersonObject,
  deletePerson,
  editPerson,
} = require("../controllers/people");

// router.get("/", getPeople);
// router.post("/", createPersonObject);
// router.post("/postman", createPostmanPersonObject);
// router.put("/:id", editPerson);
// router.delete("/:id", deletePerson);

router.route("/").get(getPeople).post(createPostmanPersonObject);
router.route("/:id").put(editPerson).delete(deletePerson);
router.route("/postman").post(createPostmanPersonObject);

module.exports = router;
