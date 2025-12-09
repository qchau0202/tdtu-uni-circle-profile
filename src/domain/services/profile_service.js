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
            const { data: byStudent, error: studentErr } = await supabase
                .from('profiles')
                .select(`
          *,
          student:students(id, student_code, email)
        `)
                .eq('student_id', id)
                .maybeSingle();

            if (studentErr) {
                throw new Error(`Failed to fetch profile: ${studentErr.message}`);
            }

            if (!byStudent) {
                return null;
            }

            return Profile.fromDatabase(byStudent);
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

    async createProfile(token, id, profileData) {
        const supabase = this.createSupabaseClient(token);

        if (id) {
            const { data: existingProfile, error: fetchError } = await supabase
                .from('profiles')
                .select('id')
                .eq('id', id)
                .maybeSingle();

            if (fetchError) {
                throw new Error(`Failed to check profile existence: ${fetchError.message}`);
            }

            if (existingProfile) {
                throw new Error('Profile already exists');
            }
        }

        const payload = id ? { id, ...profileData } : { ...profileData };

        const { data, error } = await supabase
            .from('profiles')
            .insert([payload])
            .select(`
        *,
        student:students(id, student_code, email)
      `)
            .single();

        if (error) {
            throw new Error(`Failed to create profile: ${error.message}`);
        }

        return Profile.fromDatabase(data);
    }

    async followUser(token, followerId, followingId) {
        const supabase = this.createSupabaseClient(token);

        // Prevent duplicates
        const { data: existing, error: existingErr } = await supabase
            .from('followers')
            .select('id')
            .eq('follower_id', followerId)
            .eq('following_id', followingId)
            .maybeSingle();

        if (existingErr) {
            throw new Error(`Failed to check follow status: ${existingErr.message}`);
        }

        if (existing) {
            return { success: true, message: 'Already following' };
        }

        const { error } = await supabase
            .from('followers')
            .insert([{ follower_id: followerId, following_id: followingId }]);

        if (error) {
            throw new Error(`Failed to follow user: ${error.message}`);
        }

        return { success: true };
    }

    async unfollowUser(token, followerId, followingId) {
        const supabase = this.createSupabaseClient(token);

        const { error } = await supabase
            .from('followers')
            .delete()
            .eq('follower_id', followerId)
            .eq('following_id', followingId);

        if (error) {
            throw new Error(`Failed to unfollow user: ${error.message}`);
        }

        return { success: true };
    }

    async checkFollowStatus(token, followerId, followingId) {
        const supabase = this.createSupabaseClient(token);

        const { data, error } = await supabase
            .from('followers')
            .select('id')
            .eq('follower_id', followerId)
            .eq('following_id', followingId)
            .maybeSingle();

        if (error) {
            throw new Error(`Failed to check follow status: ${error.message}`);
        }

        return { isFollowing: !!data };
    }
}

module.exports = new ProfileService();
