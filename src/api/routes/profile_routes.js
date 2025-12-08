const express = require('express');
const router = express.Router();
const profileController = require('../controllers/profile_controller');

/**
 * @swagger
 * components:
 *   schemas:
 *     Profile:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           format: uuid
 *           description: Profile ID
 *         student_id:
 *           type: string
 *           format: uuid
 *           description: Student ID (FK to students table)
 *         display_name:
 *           type: string
 *           maxLength: 255
 *           description: Display name
 *         dob:
 *           type: string
 *           format: date
 *           description: Date of birth (YYYY-MM-DD)
 *           nullable: true
 *         phone_number:
 *           type: string
 *           maxLength: 20
 *           description: Phone number
 *           nullable: true
 *         faculty:
 *           type: string
 *           maxLength: 255
 *           description: Faculty name
 *           nullable: true
 *         bio:
 *           type: string
 *           description: Biography
 *           nullable: true
 *         academic_year:
 *           type: string
 *           maxLength: 20
 *           description: Academic year (e.g., 2023-2027)
 *           nullable: true
 *         avatar_url:
 *           type: string
 *           format: uri
 *           description: Avatar image URL
 *           nullable: true
 *         social_links:
 *           type: object
 *           description: Social media links (JSONB)
 *           nullable: true
 *           additionalProperties:
 *             type: string
 *             format: uri
 *         updated_at:
 *           type: string
 *           format: date-time
 *           description: Last update timestamp
 *         student:
 *           type: object
 *           description: Related student information
 *           properties:
 *             id:
 *               type: string
 *               format: uuid
 *             student_code:
 *               type: string
 *             email:
 *               type: string
 *               format: email
 *     
 *     UpdateProfileRequest:
 *       type: object
 *       properties:
 *         display_name:
 *           type: string
 *           maxLength: 255
 *         dob:
 *           type: string
 *           format: date
 *           example: "2000-01-15"
 *         phone_number:
 *           type: string
 *           maxLength: 20
 *           example: "+84901234567"
 *         faculty:
 *           type: string
 *           maxLength: 255
 *           example: "Information Technology"
 *         bio:
 *           type: string
 *           maxLength: 5000
 *         academic_year:
 *           type: string
 *           pattern: '^\d{4}-\d{4}$'
 *           example: "2023-2027"
 *         avatar_url:
 *           type: string
 *           format: uri
 *         social_links:
 *           type: object
 *           example:
 *             facebook: "https://facebook.com/username"
 *             instagram: "https://instagram.com/username"
 *             linkedin: "https://linkedin.com/in/username"
 *             github: "https://github.com/username"
 *     
 *     Error:
 *       type: object
 *       properties:
 *         error:
 *           type: object
 *           properties:
 *             code:
 *               type: string
 *               description: Error code identifier
 *               example: "VALIDATION_ERROR"
 *             message:
 *               type: string
 *               description: Human-readable error message
 *               example: "Validation failed"
 *             details:
 *               type: string
 *               description: Additional error details
 *               example: "dob must be in YYYY-MM-DD format"
 *             status:
 *               type: integer
 *               description: HTTP status code
 *               example: 400
 */

/**
 * @swagger
 * /api/profile:
 *   get:
 *     summary: Get all profiles
 *     tags: [Profiles]
 *     responses:
 *       200:
 *         description: List of profiles
 *   post:
 *     summary: Create a new profile
 *     tags: [Profiles]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateProfileRequest'
 *     responses:
 *       201:
 *         description: Profile created
 */
router.get('/', profileController.getAllProfiles);
router.post('/', profileController.createProfile);

/**
 * @swagger
 * /api/profile/{id}:
 *   get:
 *     summary: Get profile by profile ID
 *     tags: [Profiles]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Profile found
 *       404:
 *         description: Not found
 */
router.get('/:id', profileController.getProfileById);

/**
 * @swagger
 * /api/profile/{id}:
 *   put:
 *     summary: Update profile by ID
 *     tags: [Profiles]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateProfileRequest'
 *     responses:
 *       200:
 *         description: Profile updated successfully
 *       404:
 *         description: Not found
 */
router.put('/:id', profileController.updateProfile);

/**
 * @swagger
 * /api/profile/following/{id}:
 *   post:
 *     summary: Follow a user
 *     tags: [Profiles]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Followed
 */
router.post('/following/:id', profileController.followUser);

/**
 * @swagger
 * /api/profile/following/{id}:
 *   put:
 *     summary: Unfollow a user
 *     tags: [Profiles]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Unfollowed
 */
router.put('/following/:id', profileController.unfollowUser);

module.exports = router;
