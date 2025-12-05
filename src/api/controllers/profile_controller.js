const { validateUpdateProfile } = require('../validators/profile_validator');
const profileService = require('../../domain/services/profile_service');

const getAllProfiles = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.substring(7);
    const { faculty, academic_year } = req.query;

    const filters = { faculty, academic_year };
    const result = await profileService.getAllProfiles(token, filters);

    res.status(200).json({
      success: true,
      count: result.count,
      profiles: result.profiles
    });
  } catch (error) {
    next(error);
  }
};

const getProfileById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const token = req.headers.authorization?.substring(7);

    // Validate UUID format
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    if (!uuidRegex.test(id)) {
      return res.status(400).json({
        error: {
          code: 'INVALID_UUID',
          message: 'Invalid profile ID format',
          status: 400
        }
      });
    }

    const profile = await profileService.getProfileById(token, id);

    if (!profile) {
      return res.status(404).json({
        error: {
          code: 'PROFILE_NOT_FOUND',
          message: 'Profile not found',
          status: 404
        }
      });
    }

    res.status(200).json({
      success: true,
      profile
    });
  } catch (error) {
    next(error);
  }
};

const getProfileByStudentId = async (req, res, next) => {
  try {
    const { student_id } = req.params;
    const token = req.headers.authorization?.substring(7);

    // Validate UUID format
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    if (!uuidRegex.test(student_id)) {
      return res.status(400).json({
        error: {
          code: 'INVALID_UUID',
          message: 'Invalid student ID format',
          status: 400
        }
      });
    }

    const profile = await profileService.getProfileByStudentId(token, student_id);

    if (!profile) {
      return res.status(404).json({
        error: {
          code: 'PROFILE_NOT_FOUND',
          message: 'Profile not found for this student',
          status: 404
        }
      });
    }

    res.status(200).json({
      success: true,
      profile
    });
  } catch (error) {
    next(error);
  }
};

const updateProfile = async (req, res, next) => {
  try {
    const { id } = req.params;
    const profileData = req.body;

    // Validate UUID format
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    if (!uuidRegex.test(id)) {
      return res.status(400).json({
        error: {
          code: 'INVALID_UUID',
          message: 'Invalid profile ID format',
          status: 400
        }
      });
    }

    // Check if request body is empty
    if (!profileData || Object.keys(profileData).length === 0) {
      return res.status(400).json({
        error: {
          code: 'EMPTY_REQUEST_BODY',
          message: 'No data provided for update',
          status: 400
        }
      });
    }

    // Validate profile data
    try {
      validateUpdateProfile(profileData);
    } catch (validationError) {
      return res.status(400).json({
        error: {
          code: 'VALIDATION_ERROR',
          message: 'Validation failed',
          details: validationError.message,
          status: 400
        }
      });
    }

    const token = req.headers.authorization?.substring(7);
    const profile = await profileService.updateProfile(token, id, profileData);

    if (!profile) {
      return res.status(404).json({
        error: {
          code: 'PROFILE_NOT_FOUND',
          message: 'Profile not found',
          status: 404
        }
      });
    }

    res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      profile
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllProfiles,
  getProfileById,
  getProfileByStudentId,
  updateProfile
};