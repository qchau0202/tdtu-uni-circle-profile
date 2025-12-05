const { createClient } = require('@supabase/supabase-js');
const config = require('../../config');
const Profile = require('../models/profile_model');

class ProfileService {
    constructor() { }

    createSupabaseClient(token) {
        return createClient(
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
    }

    async getAllProfiles(token, filters = {}) {
        const supabase = this.createSupabaseClient(token);
        const { faculty, academic_year } = filters;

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
            throw new Error(`Failed to fetch profiles: ${error.message}`);
        }

        const profiles = data.map(p => Profile.fromDatabase(p));
        return {
            profiles,
            count: profiles.length
        };
    }

    async getProfileById(token, id) {
        const supabase = this.createSupabaseClient(token);

        const { data, error } = await supabase
            .from('profiles')
            .select(`
        *,
        student:students(id, student_code, email)
      `)
            .eq('id', id)
            .maybeSingle();

        if (error) {
            throw new Error(`Failed to fetch profile: ${error.message}`);
        }

        if (!data) {
            return null;
        }

        return Profile.fromDatabase(data);
    }

    async getProfileByStudentId(token, studentId) {
        const supabase = this.createSupabaseClient(token);

        const { data, error } = await supabase
            .from('profiles')
            .select(`
        *,
        student:students(id, student_code, email)
      `)
            .eq('student_id', studentId)
            .maybeSingle();

        if (error) {
            throw new Error(`Failed to fetch profile: ${error.message}`);
        }

        if (!data) {
            return null;
        }

        return Profile.fromDatabase(data);
    }

    async updateProfile(token, id, profileData) {
        const supabase = this.createSupabaseClient(token);

        // Check if profile exists
        const { data: existingProfile, error: fetchError } = await supabase
            .from('profiles')
            .select('id')
            .eq('id', id)
            .maybeSingle();

        if (fetchError) {
            throw new Error(`Failed to check profile existence: ${fetchError.message}`);
        }

        if (!existingProfile) {
            return null;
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
            throw new Error(`Failed to update profile: ${error.message}`);
        }

        return Profile.fromDatabase(data);
    }
}

module.exports = new ProfileService();
