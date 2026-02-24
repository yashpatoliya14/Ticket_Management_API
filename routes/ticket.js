const {createTicket,getTickets,deleteTicket, assignTicket, statusUpdate} = require("../controllers/ticket");
const router = require("express").Router();

/**
 * @swagger
 * /ticket:
 *   post:
 *     summary: Create ticket
 *     description: Create ticket
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title: { type: string }
 *               description: { type: string }
 *               priority: { type: string }
 *     responses:
 *       200:
 *         description: Create ticket
 */
router.post("/", createTicket);

/**
 * @swagger
 * /ticket:
 *   get:
 *     summary: Get tickets
 *     description: Get tickets
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Get tickets
 */
router.get("/", getTickets);

/**
 * @swagger
 * /ticket/{id}/assign:
 *   patch:
 *     summary: Assign ticket
 *     description: Assign ticket
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               user_id: { type: string }
 *     responses:
 *       200:
 *         description: Assign ticket
 */
router.patch("/:id/assign", assignTicket);

/**
 * @swagger
 * /ticket/{id}/status:
 *   patch:
 *     summary: Update ticket status
 *     description: Update ticket status
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               status: { type: string }
 *     responses:
 *       200:
 *         description: Update ticket status
 */
router.patch("/:id/status", statusUpdate);

/**
 * @swagger
 * /ticket/{id}:
 *   delete:
 *     summary: Delete ticket
 *     description: Delete ticket
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Delete ticket
 */
router.delete("/:id", deleteTicket);

module.exports = router;