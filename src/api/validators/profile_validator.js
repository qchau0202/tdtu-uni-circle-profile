const validateUpdateProfile = (data) => {
    const errors = [];

    // Check for disallowed fields
    const allowedFields = [
        'display_name',
        'dob',
        'phone_number',
        'faculty',
        'bio',
        'academic_year',
        'avatar_url',
        'social_links'
    ];

    const disallowedFields = ['id', 'student_id', 'created_at', 'updated_at'];

    // Check if trying to update disallowed fields
    for (const field of disallowedFields) {
        if (data.hasOwnProperty(field)) {
            errors.push(`Cannot update field: ${field}`);
        }
    }

    // Check for unknown fields
    for (const field in data) {
        if (!allowedFields.includes(field)) {
            errors.push(`Unknown field: ${field}`);
        }
    }

    // Validate display_name if provided
    if (data.display_name !== undefined) {
        if (typeof data.display_name !== 'string') {
            errors.push('display_name must be a string');
        } else if (data.display_name.trim().length === 0) {
            errors.push('display_name cannot be empty');
        } else if (data.display_name.length > 255) {
            errors.push('display_name must not exceed 255 characters');
        }
    }

    // Validate dob if provided
    if (data.dob !== undefined && data.dob !== null) {
        const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
        if (typeof data.dob !== 'string' || !dateRegex.test(data.dob)) {
            errors.push('dob must be in YYYY-MM-DD format');
        } else {
            const date = new Date(data.dob);
            if (isNaN(date.getTime())) {
                errors.push('dob must be a valid date');
            }
            // Check if date is not in the future
            if (date > new Date()) {
                errors.push('dob cannot be in the future');
            }
            // Check if date is reasonable (not too old)
            const minDate = new Date('1900-01-01');
            if (date < minDate) {
                errors.push('dob must be after 1900-01-01');
            }
        }
    }

    // Validate phone_number if provided
    if (data.phone_number !== undefined && data.phone_number !== null) {
        if (typeof data.phone_number !== 'string') {
            errors.push('phone_number must be a string');
        } else if (data.phone_number.length > 20) {
            errors.push('phone_number must not exceed 20 characters');
        } else {
            // Basic phone number validation (digits, spaces, +, -, (, ))
            const phoneRegex = /^[\d\s+\-()]+$/;
            if (!phoneRegex.test(data.phone_number)) {
                errors.push('phone_number contains invalid characters');
            }
        }
    }

    // Validate faculty if provided
    if (data.faculty !== undefined && data.faculty !== null) {
        if (typeof data.faculty !== 'string') {
            errors.push('faculty must be a string');
        } else if (data.faculty.length > 255) {
            errors.push('faculty must not exceed 255 characters');
        }
    }

    // Validate bio if provided
    if (data.bio !== undefined && data.bio !== null) {
        if (typeof data.bio !== 'string') {
            errors.push('bio must be a string');
        } else if (data.bio.length > 5000) {
            errors.push('bio must not exceed 5000 characters');
        }
    }

    // Validate academic_year if provided
    if (data.academic_year !== undefined && data.academic_year !== null) {
        if (typeof data.academic_year !== 'string') {
            errors.push('academic_year must be a string');
        } else if (data.academic_year.length > 20) {
            errors.push('academic_year must not exceed 20 characters');
        } else {
            // Format: YYYY-YYYY (e.g., 2023-2027)
            const yearRegex = /^\d{4}-\d{4}$/;
            if (!yearRegex.test(data.academic_year)) {
                errors.push('academic_year must be in YYYY-YYYY format (e.g., 2023-2027)');
            }
        }
    }

    // Validate avatar_url if provided
    if (data.avatar_url !== undefined && data.avatar_url !== null) {
        if (typeof data.avatar_url !== 'string') {
            errors.push('avatar_url must be a string');
        } else {
            try {
                new URL(data.avatar_url);
            } catch {
                errors.push('avatar_url must be a valid URL');
            }
        }
    }

    // Validate social_links if provided
    if (data.social_links !== undefined && data.social_links !== null) {
        if (typeof data.social_links !== 'object' || Array.isArray(data.social_links)) {
            errors.push('social_links must be an object');
        } else {
            // Validate each social link is a string URL
            for (const [key, value] of Object.entries(data.social_links)) {
                if (typeof value !== 'string') {
                    errors.push(`social_links.${key} must be a string`);
                } else {
                    try {
                        new URL(value);
                    } catch {
                        errors.push(`social_links.${key} must be a valid URL`);
                    }
                }
            }
        }
    }

    if (errors.length > 0) {
        throw new Error(errors.join(', '));
    }

    return true;
};

module.exports = {
    validateUpdateProfile
};
