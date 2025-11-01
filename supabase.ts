import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://tgmcgxtuzbhctbmqmfmn.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRnbWNneHR1emJoY3RibXFtZm1uIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjEyMDIxNzYsImV4cCI6MjA3Njc3ODE3Nn0.0B-6NeghQq4qhTaKaYclX84HgV_NM82Tefr63EmEqoM';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// ===== USER FUNCTIONS =====
export const signUpUser = async (email: string, password: string, name: string) => {
  try {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { name },
        emailRedirectTo: `${window.location.origin}/auth/callback`
      }
    });
    if (error) throw error;

    // After sign up, automatically sign in
    if (data.user) {
      const { data: signInData, error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password
      });
      if (signInError) throw signInError;
      return { user: signInData.user, error: null };
    }

    return { user: data.user, error: null };
  } catch (error: any) {
    return { user: null, error: error.message };
  }
};

export const signInUser = async (email: string, password: string) => {
  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    });
    if (error) throw error;
    return { user: data.user, error: null };
  } catch (error: any) {
    return { user: null, error: error.message };
  }
};

export const signOutUser = async () => {
  try {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
    return { error: null };
  } catch (error: any) {
    return { error: error.message };
  }
};

export const getCurrentUser = async () => {
  try {
    const { data: { user }, error } = await supabase.auth.getUser();
    if (error) throw error;
    return { user, error: null };
  } catch (error: any) {
    return { user: null, error: error.message };
  }
};

// ===== TRIP FUNCTIONS =====
export const createTrip = async (userId: string, tripData: any) => {
  try {
    const { data, error } = await supabase
      .from('trips')
      .insert([{
        user_id: userId,
        city: tripData.city,
        date: tripData.date,
        cover_photo_url: tripData.coverPhotoUrl,
        location: tripData.location,
        categories: tripData.categories
      }])
      .select();
    if (error) throw error;

    // Transform snake_case to camelCase
    const trip = data?.[0];
    const transformedTrip = trip ? {
      ...trip,
      coverPhotoUrl: trip.cover_photo_url,
      userId: trip.user_id
    } : null;

    return { trip: transformedTrip, error: null };
  } catch (error: any) {
    return { trip: null, error: error.message };
  }
};

export const getTrips = async (userId: string) => {
  try {
    const { data, error } = await supabase
      .from('trips')
      .select('*')
      .eq('user_id', userId)
      .order('date', { ascending: false });
    if (error) throw error;

    // Transform snake_case to camelCase
    const transformedTrips = (data || []).map(trip => ({
      ...trip,
      coverPhotoUrl: trip.cover_photo_url,
      userId: trip.user_id
    }));

    return { trips: transformedTrips, error: null };
  } catch (error: any) {
    return { trips: [], error: error.message };
  }
};

export const updateTrip = async (tripId: string, tripData: any) => {
  try {
    const { data, error } = await supabase
      .from('trips')
      .update({
        city: tripData.city,
        date: tripData.date,
        cover_photo_url: tripData.coverPhotoUrl,
        location: tripData.location,
        categories: tripData.categories
      })
      .eq('id', tripId)
      .select();
    if (error) throw error;

    // Transform snake_case to camelCase
    const trip = data?.[0];
    const transformedTrip = trip ? {
      ...trip,
      coverPhotoUrl: trip.cover_photo_url,
      userId: trip.user_id
    } : null;

    return { trip: transformedTrip, error: null };
  } catch (error: any) {
    return { trip: null, error: error.message };
  }
};

export const deleteTrip = async (tripId: string) => {
  try {
    const { error } = await supabase
      .from('trips')
      .delete()
      .eq('id', tripId);
    if (error) throw error;
    return { error: null };
  } catch (error: any) {
    return { error: error.message };
  }
};

