const router = require("express").Router();
const { createTicketComment, getTicketComments, updateTicketComment, deleteTicketComment } = require("../controllers/ticketComment");

/**
 * @swagger
 * /ticketComment/{id}:
 *   post:
 *     summary: Create Ticket Comment
 *     description: Create Ticket Comment
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Ticket ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               comment: { type: string }
 *     responses:
 *       200:
 *         description: Create Ticket Comment
 */
router.post("/ticketComment/:id", createTicketComment);

/**
 * @swagger
 * /ticketComment/{id}:
 *   get:
 *     summary: Get Ticket Comments
 *     description: Get Ticket Comments
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Ticket ID
 *     responses:
 *       200:
 *         description: Get Ticket Comments
 */
router.get("/ticketComment/:id", getTicketComments);

/**
 * @swagger
 * /comments/{id}:
 *   patch:
 *     summary: Update Ticket Comment
 *     description: Update Ticket Comment
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Ticket Comment ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               comment: { type: string }
 *     responses:
 *       200:
 *         description: Update Ticket Comment
 */
router.patch("/comments/:id", updateTicketComment);

/**
 * @swagger
 * /comments/{id}:
 *   delete:
 *     summary: Delete Ticket Comment
 *     description: Delete Ticket Comment
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Ticket Comment ID
 *     responses:
 *       200:
 *         description: Delete Ticket Comment
 */
router.delete("/comments/:id", deleteTicketComment);
module.exports = router;