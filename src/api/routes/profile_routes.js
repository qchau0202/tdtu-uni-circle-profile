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
 * /:
 *   get:
 *     summary: Get all profiles
 *     tags: [Profiles]
 *     parameters:
 *       - in: query
 *         name: faculty
 *         schema:
 *           type: string
 *         description: Filter by faculty
 *       - in: query
 *         name: academic_year
 *         schema:
 *           type: string
 *         description: Filter by academic year (e.g., 2023-2027)
 *     responses:
 *       200:
 *         description: List of all profiles
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 count:
 *                   type: integer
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
 * /student/{student_id}:
 *   get:
 *     summary: Get profile by student ID
 *     tags: [Profiles]
 *     parameters:
 *       - in: path
 *         name: student_id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Student ID
 *     responses:
 *       200:
 *         description: Profile found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 profile:
 *                   $ref: '#/components/schemas/Profile'
 *       400:
 *         description: Invalid student ID format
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
router.get('/student/:student_id', profileController.getProfileByStudentId);

/**
 * @swagger
 * /{id}:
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
 *         description: Profile ID
 *     responses:
 *       200:
 *         description: Profile found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 profile:
 *                   $ref: '#/components/schemas/Profile'
 *       400:
 *         description: Invalid profile ID format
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
 * /{id}:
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
 *         description: Profile ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateProfileRequest'
 *           examples:
 *             updateBasicInfo:
 *               summary: Update basic information
 *               value:
 *                 display_name: "John Doe"
 *                 phone_number: "+84901234567"
 *                 faculty: "Information Technology"
 *             updateFullProfile:
 *               summary: Update full profile
 *               value:
 *                 display_name: "Jane Smith"
 *                 dob: "2000-05-20"
 *                 phone_number: "+84912345678"
 *                 faculty: "Computer Science"
 *                 bio: "Passionate about AI and Machine Learning"
 *                 academic_year: "2023-2027"
 *                 avatar_url: "https://example.com/avatar.jpg"
 *                 social_links:
 *                   github: "https://github.com/janesmith"
 *                   linkedin: "https://linkedin.com/in/janesmith"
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
 *                 message:
 *                   type: string
 *                 profile:
 *                   $ref: '#/components/schemas/Profile'
 *       400:
 *         description: Validation error or invalid ID
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *             examples:
 *               invalidUUID:
 *                 summary: Invalid UUID format
 *                 value:
 *                   error:
 *                     code: "INVALID_UUID"
 *                     message: "Invalid profile ID format"
 *                     status: 400
 *               emptyBody:
 *                 summary: Empty request body
 *                 value:
 *                   error:
 *                     code: "EMPTY_REQUEST_BODY"
 *                     message: "No data provided for update"
 *                     status: 400
 *               validationError:
 *                 summary: Validation failed
 *                 value:
 *                   error:
 *                     code: "VALIDATION_ERROR"
 *                     message: "Validation failed"
 *                     details: "dob must be in YYYY-MM-DD format, phone_number contains invalid characters"
 *                     status: 400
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
