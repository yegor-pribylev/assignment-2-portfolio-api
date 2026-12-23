const router = require("express").Router();
const controller = require("../controllers/profileController");
const validateProfile = require("../middleware/validateProfile");

router.get("/", controller.list);
router.get("/:id", controller.getOne);
router.post("/", validateProfile, controller.create);
router.put("/:id", validateProfile, controller.update);
router.delete("/:id", controller.remove);

module.exports = router;
