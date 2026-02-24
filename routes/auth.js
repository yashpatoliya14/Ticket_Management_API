const router = require("express").Router();
const { login } = require("../controllers/auth");
/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: Login
 *     description: Login
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email: { type: string }
 *               password: { type: string } 
 *     responses:
 *       200:
 *         description: Login
 */
router.post("/login", (req, res) => {
    login(req, res);
});



module.exports = router;

