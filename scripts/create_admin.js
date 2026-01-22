const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !serviceRoleKey) {
    console.error('Missing Supabase URL or Service Role Key in .env');
    process.exit(1);
}

const supabase = createClient(supabaseUrl, serviceRoleKey);

async function createAdmin() {
    const email = 'staff@firestart.agency';
    const password = 'nz;0sPIY5Qx3';
    const firstName = 'Admin';
    const lastName = 'Staff';

    console.log(`Creating/Updating admin user: ${email}`);

    // 1. Create or Get User
    // We use admin.createUser which bypasses email confirmation if configured, or just creates it.
    // If user exists, it throws error usually, so we check first or just try catch.

    // Note: listUsers requires permissions, assuming service role has it.
    const { data: { users }, error: listError } = await supabase.auth.admin.listUsers();

    let functionUser = users.find(u => u.email === email);
    let userId;

    if (!functionUser) {
        console.log('User does not exist, creating...');
        const { data, error } = await supabase.auth.admin.createUser({
            email,
            password,
            email_confirm: true,
            user_metadata: { first_name: firstName, last_name: lastName }
        });

        if (error) {
            console.error('Error creating user:', error.message);
            process.exit(1);
        }
        userId = data.user.id;
        console.log(`User created with ID: ${userId}`);
    } else {
        console.log('User already exists, updating password and metadata...');
        userId = functionUser.id;
        const { error } = await supabase.auth.admin.updateUserById(userId, {
            password: password,
            user_metadata: { first_name: firstName, last_name: lastName }
        });
        if (error) {
            console.error('Error updating user:', error.message);
        }
    }

    // 2. Update Profile Role to 'admin'
    // The 'profiles' table is populated by trigger usually, but we want to force 'admin'.
    // We wait a brief moment for trigger if new user, or just update.
    console.log('Updating profile role to admin...');

    // Retry loop for trigger delay
    let profileUpdated = false;
    for (let i = 0; i < 5; i++) {
        const { error: updateError } = await supabase
            .from('profiles')
            .update({ role: 'admin' })
            .eq('id', userId);

        if (!updateError) {
            profileUpdated = true;
            break;
        }
        console.log(`Attempt ${i + 1} failed: ${updateError.message}, retrying...`);
        await new Promise(r => setTimeout(r, 2000));
    }

    if (!profileUpdated) {
        console.log('Update failed, trying to UPSERT profile directly...');
        const { error: upsertError } = await supabase.from('profiles').upsert({
            id: userId,
            email: email,
            role: 'admin',
            first_name: firstName,
            last_name: lastName
        });

        if (upsertError) console.error('Upsert failed:', upsertError.message);
        else console.log('✅ Success! User profile upserted as admin.');
    } else {
        console.log('✅ Success! User set as admin.');
    }

    if (profileUpdated) {
        console.log('✅ Success! User set as admin.');
    } else {
        console.error('Failed to update profile role.');
    }
}

createAdmin();
