const supabase = require('../config/supabase');
const { decrypt, encrypt } = require('../utils/encryption');

// Endpoint: POST /api/client/handshake
// Expects an encrypted payload from the Request Body.
exports.handshake = async (req, res) => {
  try {
    const encryptedPayload = req.body.payload;
    if (!encryptedPayload) {
      return res.status(400).json({ error: 'Missing encrypted payload' });
    }

    // Decrypt the payload
    // Expected JSON inside: { "key": "...", "hwid": "...", "os": "windows/android", "appIntegrityHash": "..." }
    const decryptedStr = decrypt(encryptedPayload);
    const payload = JSON.parse(decryptedStr);
    const { key, hwid, os } = payload;

    // 1. Find License by Key
    const { data: license, error: licenseError } = await supabase
      .from('licenses')
      .select('*')
      .eq('key', key)
      .single();

    if (licenseError || !license) {
      const response = encrypt(JSON.stringify({ status: 'INVALID', message: 'License not found' }));
      return res.json({ payload: response });
    }

    // 2. Check if Banned
    if (license.status === 'banned') {
      const response = encrypt(JSON.stringify({ status: 'BANNED', message: 'License belongs to a banned user.' }));
      return res.json({ payload: response });
    }

    // 3. HWID Check or Lock
    if (!license.hwid) {
      // First time use, lock to this HWID
      const { error: updateError } = await supabase
        .from('licenses')
        .update({ hwid: hwid, os: os, status: 'active' })
        .eq('id', license.id);
        
      if (updateError) throw updateError;
    } else if (license.hwid !== hwid) {
      // Hardware Mismatch
      // Add a log for failed attempt?
      await supabase.from('access_logs').insert([{ license_id: license.id, ip: req.ip, event: 'HWID_MISMATCH' }]);
      
      const response = encrypt(JSON.stringify({ status: 'HWID_MISMATCH', message: 'Hardware ID does not match the registered device.' }));
      return res.json({ payload: response });
    }

    // 4. Check Expiration
    if (license.expires_at && new Date() > new Date(license.expires_at)) {
      const response = encrypt(JSON.stringify({ status: 'EXPIRED', message: 'License has expired.' }));
      return res.json({ payload: response });
    }

    // 5. Success - generate a session identifier / token or success instruction
    await supabase.from('access_logs').insert([{ license_id: license.id, ip: req.ip, event: 'SUCCESS_HANDSHAKE' }]);

    const responsePayload = {
      status: 'SUCCESS',
      session_token: 'dummy_session_token_' + Date.now(), // Real app could use short-lived JWTs
      expires_at: license.expires_at,
      instructions: {
        access_level: 'full',
        features: ['aim', 'esp'] // example features
      }
    };

    const response = encrypt(JSON.stringify(responsePayload));
    return res.json({ payload: response });

  } catch (error) {
    console.error('Handshake error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Endpoint: POST /api/client/heartbeat
exports.heartbeat = async (req, res) => {
  try {
     const encryptedPayload = req.body.payload;
     if (!encryptedPayload) {
       return res.status(400).json({ error: 'Missing encrypted payload' });
     }
 
     // Expected JSON inside: { "session_token": "...", "key": "..." }
     const decryptedStr = decrypt(encryptedPayload);
     const { key } = JSON.parse(decryptedStr);
 
     // Re-check base validity fast
     const { data: license } = await supabase
        .from('licenses')
        .select('status, expires_at')
        .eq('key', key)
        .single();
    
     if (!license || license.status === 'banned') {
       return res.json({ payload: encrypt(JSON.stringify({ status: 'BANNED' })) });
     }

     if (license.expires_at && new Date() > new Date(license.expires_at)) {
       return res.json({ payload: encrypt(JSON.stringify({ status: 'EXPIRED' })) });
     }

     return res.json({ payload: encrypt(JSON.stringify({ status: 'SUCCESS' })) });
  } catch (error) {
    console.error('Heartbeat error: ', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
