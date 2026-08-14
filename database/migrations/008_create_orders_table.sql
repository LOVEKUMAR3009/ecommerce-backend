CREATE TABLE orders (
    id BIGSERIAL PRIMARY KEY,

    user_id BIGINT NOT NULL,

    status VARCHAR(30) NOT NULL DEFAULT 'PENDING',

    subtotal NUMERIC(12,2) NOT NULL,

    discount NUMERIC(12,2) NOT NULL DEFAULT 0,

    tax NUMERIC(12,2) NOT NULL DEFAULT 0,

    shipping_charge NUMERIC(12,2) NOT NULL DEFAULT 0,

    grand_total NUMERIC(12,2) NOT NULL,

    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_orders_user
        FOREIGN KEY(user_id)
        REFERENCES users(id)
        ON DELETE RESTRICT,

    CONSTRAINT chk_subtotal
        CHECK(subtotal >= 0),

    CONSTRAINT chk_discount
        CHECK(discount >= 0),

    CONSTRAINT chk_tax
        CHECK(tax >= 0),

    CONSTRAINT chk_shipping
        CHECK(shipping_charge >= 0),

    CONSTRAINT chk_grand_total
        CHECK(grand_total >= 0)
);

CREATE INDEX idx_orders_user
ON orders(user_id);

CREATE INDEX idx_orders_status
ON orders(status);