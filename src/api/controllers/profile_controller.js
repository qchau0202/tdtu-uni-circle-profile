const { createClient } = require('@supabase/supabase-js');
const config = require('../../config');
const { validateUpdateProfile } = require('../validators/profile_validator');

const getAllProfiles = async (req, res, next) => {
  try {
    // Get JWT token from request (set by auth middleware)
    const token = req.headers.authorization?.substring(7);

    // Create Supabase client with user's JWT token
    const supabase = createClient(
      config.supabase.url,
      config.supabase.anonKey,
      {
        global: {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      }
    );

    const { faculty, academic_year } = req.query;

    let query = supabase
      .from('profiles')
      .select(`
        *,
        student:students(id, student_code, email)
      `);

    // Optional filters
    if (faculty) {
      query = query.eq('faculty', faculty);
    }
    if (academic_year) {
      query = query.eq('academic_year', academic_year);
    }

    const { data, error } = await query.order('updated_at', { ascending: false });

    if (error) {
      return res.status(500).json({
        error: {
          message: 'Failed to fetch profiles',
          details: error.message,
          status: 500
        }
      });
    }

    res.status(200).json({
      success: true,
      count: data.length,
      profiles: data
    });
  } catch (error) {
    next(error);
  }
};

const getProfileById = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Validate UUID format
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    if (!uuidRegex.test(id)) {
      return res.status(400).json({
        error: {
          message: 'Invalid profile ID format',
          status: 400
        }
      });
    }

    // Get JWT token from request
    const token = req.headers.authorization?.substring(7);

    // Create Supabase client with user's JWT token
    const supabase = createClient(
      config.supabase.url,
      config.supabase.anonKey,
      {
        global: {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      }
    );

    const { data, error } = await supabase
      .from('profiles')
      .select(`
        *,
        student:students(id, student_code, email)
      `)
      .eq('id', id)
      .maybeSingle();

    if (error) {
      return res.status(500).json({
        error: {
          message: 'Failed to fetch profile',
          details: error.message,
          status: 500
        }
      });
    }

    if (!data) {
      return res.status(404).json({
        error: {
          message: 'Profile not found',
          status: 404
        }
      });
    }

    res.status(200).json({
      success: true,
      profile: data
    });
  } catch (error) {
    next(error);
  }
};

const getProfileByStudentId = async (req, res, next) => {
  try {
    const { student_id } = req.params;

    // Validate UUID format
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    if (!uuidRegex.test(student_id)) {
      return res.status(400).json({
        error: {
          message: 'Invalid student ID format',
          status: 400
        }
      });
    }

    // Get JWT token from request
    const token = req.headers.authorization?.substring(7);

    // Create Supabase client with user's JWT token
    const supabase = createClient(
      config.supabase.url,
      config.supabase.anonKey,
      {
        global: {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      }
    );

    const { data, error } = await supabase
      .from('profiles')
      .select(`
        *,
        student:students(id, student_code, email)
      `)
      .eq('student_id', student_id)
      .maybeSingle();

    if (error) {
      return res.status(500).json({
        error: {
          message: 'Failed to fetch profile',
          details: error.message,
          status: 500
        }
      });
    }

    if (!data) {
      return res.status(404).json({
        error: {
          message: 'Profile not found for this student',
          status: 404
        }
      });
    }

    res.status(200).json({
      success: true,
      profile: data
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
          message: 'Invalid profile ID format',
          status: 400
        }
      });
    }

    // Check if request body is empty
    if (!profileData || Object.keys(profileData).length === 0) {
      return res.status(400).json({
        error: {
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
          message: 'Validation failed',
          details: validationError.message,
          status: 400
        }
      });
    }

    // Get JWT token from request
    const token = req.headers.authorization?.substring(7);

    // Create Supabase client with user's JWT token
    const supabase = createClient(
      config.supabase.url,
      config.supabase.anonKey,
      {
        global: {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      }
    );

    // Check if profile exists
    const { data: existingProfile, error: fetchError } = await supabase
      .from('profiles')
      .select('id')
      .eq('id', id)
      .maybeSingle();

    if (fetchError) {
      return res.status(500).json({
        error: {
          message: 'Failed to check profile existence',
          details: fetchError.message,
          status: 500
        }
      });
    }

    if (!existingProfile) {
      return res.status(404).json({
        error: {
          message: 'Profile not found',
          status: 404
        }
      });
    }

    // Update the profile
    const { data, error } = await supabase
      .from('profiles')
      .update(profileData)
      .eq('id', id)
      .select(`
        *,
        student:students(id, student_code, email)
      `)
      .single();

    if (error) {
      return res.status(500).json({
        error: {
          message: 'Failed to update profile',
          details: error.message,
          status: 500
        }
      });
    }

    res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      profile: data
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
