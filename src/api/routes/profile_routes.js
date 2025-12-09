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
 *     description: Retrieve a list of all profiles
 *     tags: [Profiles]
 *     responses:
 *       200:
 *         description: List of profiles retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 profiles:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Profile'
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get('/', profileController.getAllProfiles);

/**
 * @swagger
 * /api/profile:
 *   post:
 *     summary: Create a new profile
 *     description: Create a new profile for a student
 *     tags: [Profiles]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateProfileRequest'
 *     responses:
 *       201:
 *         description: Profile created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 profile:
 *                   $ref: '#/components/schemas/Profile'
 *       400:
 *         description: Validation error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       401:
 *         description: Authentication required
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.post('/', profileController.createProfile);

/**
 * @swagger
 * /api/profile/following/{id}:
 *   post:
 *     summary: Follow a user
 *     description: Follow another user by their profile ID
 *     tags: [Profiles]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Profile ID of the user to follow
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - follower_id
 *             properties:
 *               follower_id:
 *                 type: string
 *                 format: uuid
 *                 description: ID of the user who is following (current user)
 *     responses:
 *       200:
 *         description: Successfully followed the user
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: "Successfully followed user"
 *       400:
 *         description: Invalid request (e.g., invalid UUID, already following, cannot follow yourself)
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       401:
 *         description: Authentication required
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       404:
 *         description: Profile not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.post('/following/:id', profileController.followUser);

/**
 * @swagger
 * /api/profile/following/{id}:
 *   put:
 *     summary: Unfollow a user
 *     description: Unfollow a user by their profile ID
 *     tags: [Profiles]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Profile ID of the user to unfollow
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - follower_id
 *             properties:
 *               follower_id:
 *                 type: string
 *                 format: uuid
 *                 description: ID of the user who is unfollowing (current user)
 *     responses:
 *       200:
 *         description: Successfully unfollowed the user
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: "Successfully unfollowed user"
 *       400:
 *         description: Invalid request (e.g., invalid UUID, not following)
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       401:
 *         description: Authentication required
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       404:
 *         description: Profile or follow relationship not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.put('/following/:id', profileController.unfollowUser);

/**
 * @swagger
 * /api/profile/{id}:
 *   get:
 *     summary: Get profile by id
 *     description: Retrieve a specific profile by its ID (can be profile ID or student ID)
 *     tags: [Profiles]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Profile ID or Student ID
 *     responses:
 *       200:
 *         description: Profile retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 profile:
 *                   $ref: '#/components/schemas/Profile'
 *       400:
 *         description: Invalid UUID format
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       404:
 *         description: Profile not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get('/:id', profileController.getProfileById);

/**
 * @swagger
 * /api/profile/{id}:
 *   put:
 *     summary: Update profile by Profile_id
 *     description: Update an existing profile by its profile ID (owner only)
 *     tags: [Profiles]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Profile ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateProfileRequest'
 *     responses:
 *       200:
 *         description: Profile updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 profile:
 *                   $ref: '#/components/schemas/Profile'
 *       400:
 *         description: Validation error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       401:
 *         description: Authentication required
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       403:
 *         description: Permission denied (not the owner)
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       404:
 *         description: Profile not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.put('/:id', profileController.updateProfile);

module.exports = router;
