ALTER TABLE shop_settings ADD COLUMN owner_name VARCHAR(120);

UPDATE shop_settings
SET owner_name = 'Yogesh Pawar',
    location_short = 'Near Mata Mandir, Bichhua, Chhindwara',
    address = 'Near Mata Mandir, Bichhua, District Chhindwara, Madhya Pradesh 480111, India',
    phone_number = '+91 7723935247',
    whatsapp_number = '917723935247',
    opening_hours = 'Mon – Sun: 8:30 AM – 8:30 PM',
    google_maps_embed_url = 'https://www.google.com/maps?q=Mata+Mandir,Bichhua,Chhindwara,Madhya+Pradesh,India&output=embed',
    google_maps_directions_url = 'https://www.google.com/maps/search/?api=1&query=Mata+Mandir,Bichhua,Chhindwara,Madhya+Pradesh,India',
    price_display_note = 'Call or WhatsApp Yogesh Pawar (+91 7723935247) for today''s shop rates & stock.'
WHERE id = 1;
