# Shopify Live — custom app API scopes (backup)

Reference copy of scopes that were configured on the **Shopify Live** custom app before they were revoked. Use this when re-creating the app or updating scopes in the Partner Dashboard.

Saved: April 2026.

## Admin (authenticated) scopes

- `read_customers`
- `read_price_rules`
- `read_files`
- `write_files`
- `read_inventory`
- `write_inventory`
- `read_orders`
- `read_products`
- `write_products`
- `read_publications`
- `read_reports`

## Storefront (unauthenticated) scopes

- `unauthenticated_write_checkouts`
- `unauthenticated_read_checkouts`
- `unauthenticated_write_customers`
- `unauthenticated_read_customer_tags`
- `unauthenticated_read_metaobjects`
- `unauthenticated_read_product_pickup_locations`
- `unauthenticated_read_product_inventory`
- `unauthenticated_read_product_listings`
- `unauthenticated_read_product_tags`
- `unauthenticated_read_selling_plans`
- `unauthenticated_read_content`

## One line (comma-separated, for copy-paste)

```
read_customers,read_price_rules,read_files,write_files,read_inventory,write_inventory,read_orders,read_products,write_products,read_publications,read_reports,unauthenticated_write_checkouts,unauthenticated_read_checkouts,unauthenticated_write_customers,unauthenticated_read_customer_tags,unauthenticated_read_metaobjects,unauthenticated_read_product_pickup_locations,unauthenticated_read_product_inventory,unauthenticated_read_product_listings,unauthenticated_read_product_tags,unauthenticated_read_selling_plans,unauthenticated_read_content
```

Note: your original list included `read_reports` twice; this backup lists each scope once.
