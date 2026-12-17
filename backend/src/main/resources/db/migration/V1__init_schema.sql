CREATE TABLE admin_users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(80) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(40) NOT NULL DEFAULT 'ROLE_ADMIN',
    active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE categories (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(120) NOT NULL,
    name_hi VARCHAR(160) NOT NULL,
    slug VARCHAR(140) NOT NULL UNIQUE,
    description VARCHAR(500),
    image_url VARCHAR(500),
    display_order INT NOT NULL DEFAULT 0,
    active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE brands (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(120) NOT NULL,
    slug VARCHAR(140) NOT NULL UNIQUE,
    tagline VARCHAR(200),
    description VARCHAR(600),
    official_url VARCHAR(500),
    logo_url VARCHAR(500),
    featured BOOLEAN NOT NULL DEFAULT FALSE,
    authorized_dealer BOOLEAN NOT NULL DEFAULT FALSE,
    active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE products (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(200) NOT NULL,
    slug VARCHAR(220) NOT NULL UNIQUE,
    brand_id BIGINT NOT NULL,
    category_id BIGINT NOT NULL,
    paint_type VARCHAR(140) NOT NULL,
    usage_area VARCHAR(40) NOT NULL,
    finish VARCHAR(100) NOT NULL,
    short_description VARCHAR(500) NOT NULL,
    detailed_description VARCHAR(2000) NOT NULL,
    surface_suitability VARCHAR(500) NOT NULL,
    coverage VARCHAR(300) NOT NULL,
    application_instructions VARCHAR(1000) NOT NULL,
    official_reference_url VARCHAR(500),
    featured BOOLEAN NOT NULL DEFAULT FALSE,
    active BOOLEAN NOT NULL DEFAULT TRUE,
    availability_status VARCHAR(40) NOT NULL DEFAULT 'ENQUIRE_AVAILABILITY',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_product_brand FOREIGN KEY (brand_id) REFERENCES brands (id),
    CONSTRAINT fk_product_category FOREIGN KEY (category_id) REFERENCES categories (id)
);

CREATE INDEX idx_products_brand ON products (brand_id);
CREATE INDEX idx_products_category ON products (category_id);
CREATE INDEX idx_products_featured ON products (featured);
CREATE INDEX idx_products_usage ON products (usage_area);

CREATE TABLE product_variants (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    product_id BIGINT NOT NULL,
    size_label VARCHAR(50) NOT NULL,
    unit VARCHAR(30) NOT NULL,
    price DECIMAL(12, 2),
    stock_quantity INT NOT NULL DEFAULT 0,
    availability_status VARCHAR(40) NOT NULL DEFAULT 'ENQUIRE_AVAILABILITY',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_variant_product FOREIGN KEY (product_id) REFERENCES products (id) ON DELETE CASCADE
);

CREATE INDEX idx_variants_product ON product_variants (product_id);

CREATE TABLE product_images (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    product_id BIGINT NOT NULL,
    image_url VARCHAR(500) NOT NULL,
    alt_text VARCHAR(250),
    primary_image BOOLEAN NOT NULL DEFAULT FALSE,
    display_order INT NOT NULL DEFAULT 0,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_image_product FOREIGN KEY (product_id) REFERENCES products (id) ON DELETE CASCADE
);

CREATE TABLE paint_colours (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    code VARCHAR(40) NOT NULL UNIQUE,
    hex_code VARCHAR(16) NOT NULL,
    family VARCHAR(80) NOT NULL,
    trending BOOLEAN NOT NULL DEFAULT FALSE,
    recommended_room VARCHAR(140)
);

CREATE TABLE enquiries (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    customer_name VARCHAR(140) NOT NULL,
    phone VARCHAR(30) NOT NULL,
    email VARCHAR(160),
    product_id BIGINT,
    product_name VARCHAR(220),
    paint_colour_name VARCHAR(120),
    message VARCHAR(2000) NOT NULL,
    preferred_contact_method VARCHAR(30) DEFAULT 'WHATSAPP',
    status VARCHAR(30) NOT NULL DEFAULT 'NEW',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_enquiries_status ON enquiries (status);

CREATE TABLE offers (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    subtitle VARCHAR(600),
    discount_text VARCHAR(80) NOT NULL,
    banner_image_url VARCHAR(500),
    start_date DATE NOT NULL,
    expiry_date DATE NOT NULL,
    active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE shop_settings (
    id BIGINT PRIMARY KEY,
    shop_name VARCHAR(160) NOT NULL,
    tagline VARCHAR(220) NOT NULL,
    location_short VARCHAR(160) NOT NULL,
    address VARCHAR(400) NOT NULL,
    phone_number VARCHAR(80) NOT NULL,
    whatsapp_number VARCHAR(60),
    email VARCHAR(160),
    opening_hours VARCHAR(220) NOT NULL,
    google_maps_embed_url VARCHAR(600),
    google_maps_directions_url VARCHAR(600),
    facebook_url VARCHAR(300),
    instagram_url VARCHAR(300),
    price_display_note VARCHAR(300),
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);
