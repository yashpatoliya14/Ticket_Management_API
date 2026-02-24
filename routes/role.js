const router = require("express").Router();
const {createRole} = require("../controllers/role");

/**
 * @swagger
 * /roles:
 *   post:
 *     summary: Create Role
 *     description: Create Role
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name: { type: string }
 *     responses:
 *       200:
 *         description: Role created successfully
 */
router.post("/roles", (req, res) => {
    createRole(req, res);
});

module.exports = router;
