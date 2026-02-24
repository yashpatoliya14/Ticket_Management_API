const router = require("express").Router();
const { createUser,getUsers } = require("../controllers/user");

/**
 * @swagger
 * /users:
 *   post:
 *     summary: Signup
 *     description: Signup
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name: { type: string }
 *               email: { type: string }
 *               password: { type: string } 
 *               role: { type: string }
 *     responses:
 *       200:
 *         description: Signup
 */
router.post("/users", (req, res) => {
    createUser(req, res);
});

/**
 * @swagger
 * /users:
 *   get:
 *     summary: Get Users
 *     description: Get Users
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Get Users
 */
router.get("/users", (req, res) => {
    getUsers(req, res);
});

module.exports = router;

