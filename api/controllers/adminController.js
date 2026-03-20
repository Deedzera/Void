const supabase = require('../config/supabase');
const crypto = require('crypto');

// Generate a random product key
exports.generateKey = async (req, res) => {
  try {
    const { duration_days, product_id } = req.body;
    const adminId = req.user.userId;

    const key = [...Array(4)].map(() => crypto.randomBytes(2).toString('hex').toUpperCase()).join('-');
    
    // Calculate expiration if duration is provided (null for lifetime)
    let expiresAt = null;
    if (duration_days) {
      expiresAt = new Date();
      expiresAt.setDate(expiresAt.getDate() + duration_days);
    }

    const { data: license, error } = await supabase
      .from('licenses')
      .insert([{ key, expires_at: expiresAt, status: 'unused', product_id }])
      .select()
      .single();

    if (error) throw error;
    res.status(201).json({ message: 'Key generated successfully', license });
  } catch (error) {
    console.error('Error generating key:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Remote Ban a license
exports.remoteBan = async (req, res) => {
  try {
    const { licenseId } = req.params;
    const { error } = await supabase
      .from('licenses')
      .update({ status: 'banned' })
      .eq('id', licenseId);
      
    if (error) throw error;
    res.status(200).json({ message: 'License successfully banned' });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Reset HWID
exports.resetHwid = async (req, res) => {
  try {
    const { licenseId } = req.params;
    const { error } = await supabase
      .from('licenses')
      .update({ hwid: null, os: null })
      .eq('id', licenseId);
      
    if (error) throw error;
    res.status(200).json({ message: 'HWID successfully reset for license' });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Get Access Logs
exports.getLogs = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('access_logs')
      .select('*, licenses(key, owner_id)')
      .order('created_at', { ascending: false })
      .limit(100);

    if (error) throw error;
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};
