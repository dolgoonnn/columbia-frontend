// Meta Data
export interface MetaData {
  id: number;
  key: string;
  value: string | number | boolean | object;
}

// Image
export interface Image {
  id: number;
  src: string;
  name?: string;
  alt: string;
  date_created?: string;
  date_created_gmt?: string;
  date_modified?: string;
  date_modified_gmt?: string;
}

// Product Attribute
export interface ProductAttribute {
  id: number;
  name: string;
  slug?: string;
  position: number;
  visible: boolean;
  variation: boolean;
  options: string[];
}

// Product Dimensions
export interface Dimensions {
  length: string;
  width: string;
  height: string;
}

// Product Category
export interface ProductCategory {
  id: number;
  name: string;
  slug: string;
}

// Product Tag
export interface ProductTag {
  id: number;
  name: string;
  slug: string;
}

// Download
export interface Download {
  id: string;
  name: string;
  file: string;
}

// Default Attribute
export interface DefaultAttribute {
  id: number;
  name: string;
  option: string;
}

// Product
export interface Product {
  id: number;
  name: string;
  slug: string;
  permalink: string;
  date_created: string;
  date_created_gmt: string;
  date_modified: string;
  date_modified_gmt: string;
  type: "simple" | "grouped" | "external" | "variable";
  status: "draft" | "pending" | "private" | "publish";
  featured: boolean;
  catalog_visibility: "visible" | "catalog" | "search" | "hidden";
  description: string;
  short_description: string;
  sku: string;
  price: string;
  regular_price: string;
  sale_price: string;
  date_on_sale_from: string | null;
  date_on_sale_from_gmt: string | null;
  date_on_sale_to: string | null;
  date_on_sale_to_gmt: string | null;
  on_sale: boolean;
  purchasable: boolean;
  total_sales: number;
  virtual: boolean;
  downloadable: boolean;
  downloads: Download[];
  download_limit: number;
  download_expiry: number;
  external_url: string;
  button_text: string;
  tax_status: "taxable" | "shipping" | "none";
  tax_class: string;
  manage_stock: boolean;
  stock_quantity: number | null;
  stock_status: "instock" | "outofstock" | "onbackorder";
  backorders: "no" | "notify" | "yes";
  backorders_allowed: boolean;
  backordered: boolean;
  sold_individually: boolean;
  weight: string;
  dimensions: Dimensions;
  shipping_required: boolean;
  shipping_taxable: boolean;
  shipping_class: string;
  shipping_class_id: number;
  reviews_allowed: boolean;
  average_rating: string;
  rating_count: number;
  upsell_ids: number[];
  cross_sell_ids: number[];
  parent_id: number;
  purchase_note: string;
  categories: ProductCategory[];
  tags: ProductTag[];
  images: Image[];
  attributes: ProductAttribute[];
  default_attributes: DefaultAttribute[];
  variations: number[];
  grouped_products: number[];
  menu_order: number;
  related_ids: number[];
  meta_data: MetaData[];
  // _links?: any;
}

// Product Variation
export interface ProductVariation {
  id: number;
  date_created: string;
  date_created_gmt: string;
  date_modified: string;
  date_modified_gmt: string;
  description: string;
  permalink: string;
  sku: string;
  price: string;
  regular_price: string;
  sale_price: string;
  date_on_sale_from: string | null;
  date_on_sale_from_gmt: string | null;
  date_on_sale_to: string | null;
  date_on_sale_to_gmt: string | null;
  on_sale: boolean;
  status: "draft" | "pending" | "private" | "publish";
  purchasable: boolean;
  virtual: boolean;
  downloadable: boolean;
  downloads: Download[];
  download_limit: number;
  download_expiry: number;
  tax_status: "taxable" | "shipping" | "none";
  tax_class: string;
  manage_stock: boolean;
  stock_quantity: number | null;
  stock_status: "instock" | "outofstock" | "onbackorder";
  backorders: "no" | "notify" | "yes";
  backorders_allowed: boolean;
  backordered: boolean;
  weight: string;
  dimensions: Dimensions;
  shipping_class: string;
  shipping_class_id: number;
  image: Image;
  attributes: { id: number; name: string; option: string }[];
  menu_order: number;
  meta_data: MetaData[];
  // _links?: any;
}

// Category
export interface Category {
  id: number;
  name: string;
  slug: string;
  parent: number;
  description: string;
  display: "default" | "products" | "subcategories" | "both";
  image: Image | null;
  menu_order: number;
  count: number;
  // _links?: any;
}

// Address
export interface Address {
  first_name: string;
  last_name: string;
  company?: string;
  address_1: string;
  address_2?: string;
  city: string;
  state: string;
  postcode: string;
  country: string;
  email?: string;
  phone?: string;
}

// Customer
export interface Customer {
  id: number;
  date_created: string;
  date_created_gmt: string;
  date_modified: string;
  date_modified_gmt: string;
  email: string;
  first_name: string;
  last_name: string;
  role: string;
  username: string;
  billing: Address;
  shipping: Address;
  is_paying_customer: boolean;
  avatar_url: string;
  meta_data: MetaData[];
  // _links?: any;
}

// Tax Line
export interface TaxLine {
  id: number;
  rate_code: string;
  rate_id: number;
  label: string;
  compound: boolean;
  tax_total: string;
  shipping_tax_total: string;
  rate_percent: number;
  meta_data: MetaData[];
}

// Order Line Item
export interface OrderLineItem {
  id: number;
  name: string;
  product_id: number;
  variation_id: number;
  quantity: number;
  tax_class: string;
  subtotal: string;
  subtotal_tax: string;
  total: string;
  total_tax: string;
  taxes: { id: number; total: string; subtotal: string }[];
  meta_data: MetaData[];
  sku: string;
  price: number;
  image?: Image;
  parent_name?: string | null;
}

// Shipping Line
export interface ShippingLine {
  id: number;
  method_title: string;
  method_id: string;
  instance_id: string;
  total: string;
  total_tax: string;
  taxes: { id: number; total: string }[];
  meta_data: MetaData[];
}

// Fee Line
export interface FeeLine {
  id: number;
  name: string;
  tax_class: string;
  tax_status: "taxable" | "none";
  amount: string;
  total: string;
  total_tax: string;
  taxes: { id: number; total: string; subtotal: string }[];
  meta_data: MetaData[];
}

// Coupon Line
export interface CouponLine {
  id: number;
  code: string;
  discount: string;
  discount_tax: string;
  meta_data: MetaData[];
}

// Refund Line
export interface RefundLine {
  id: number;
  refund_id: number;
  subtotal: string;
  subtotal_tax: string;
  total: string;
  total_tax: string;
  taxes: { id: number; total: string; subtotal: string }[];
}

// Order
export interface Order {
  id: number;
  order_id: string;
  parent_id: number;
  number: string;
  order_key: string;
  created_via: string;
  version: string;
  status:
    | "pending"
    | "processing"
    | "on-hold"
    | "completed"
    | "cancelled"
    | "refunded"
    | "failed"
    | "trash";
  currency: string;
  date_created: string;
  date_created_gmt: string;
  date_modified: string;
  date_modified_gmt: string;
  discount_total: string;
  discount_tax: string;
  shipping_total: string;
  shipping_tax: string;
  cart_tax: string;
  total: string;
  total_tax: string;
  prices_include_tax: boolean;
  customer_id: number;
  customer_ip_address: string;
  customer_user_agent: string;
  customer_note: string;
  billing: Address;
  shipping: Address;
  payment_method: string;
  payment_method_title: string;
  transaction_id: string;
  date_paid: string | null;
  date_paid_gmt: string | null;
  date_completed: string | null;
  date_completed_gmt: string | null;
  cart_hash: string;
  meta_data: MetaData[];
  line_items: OrderLineItem[];
  tax_lines: TaxLine[];
  shipping_lines: ShippingLine[];
  fee_lines: FeeLine[];
  coupon_lines: CouponLine[];
  refunds: RefundLine[];
  set_paid?: boolean;
  // _links?: any;
}

// Coupon
export interface Coupon {
  id: number;
  code: string;
  amount: string;
  date_created: string;
  date_created_gmt: string;
  date_modified: string;
  date_modified_gmt: string;
  discount_type: "percent" | "fixed_cart" | "fixed_product";
  description: string;
  date_expires: string | null;
  date_expires_gmt: string | null;
  usage_count: number;
  individual_use: boolean;
  product_ids: number[];
  excluded_product_ids: number[];
  usage_limit: number | null;
  usage_limit_per_user: number | null;
  limit_usage_to_x_items: number | null;
  free_shipping: boolean;
  product_categories: number[];
  excluded_product_categories: number[];
  exclude_sale_items: boolean;
  minimum_amount: string;
  maximum_amount: string;
  email_restrictions: string[];
  used_by: string[];
  meta_data: MetaData[];
  // _links?: any;
}

// Cart (Store API)
export interface Cart {
  coupons: Array<{
    code: string;
    discount_type: string;
    totals: {
      total_discount: string;
      total_discount_tax: string;
      currency_code: string;
      currency_symbol: string;
      currency_minor_unit: number;
      currency_decimal_separator: string;
      currency_thousand_separator: string;
      currency_prefix: string;
      currency_suffix: string;
    };
  }>;
  items: CartItem[];
  items_count: number;
  items_weight: number;
  needs_payment: boolean;
  needs_shipping: boolean;
  payment_methods: string[];
  totals: {
    total_items: string;
    total_items_tax: string;
    total_fees: string;
    total_fees_tax: string;
    total_discount: string;
    total_discount_tax: string;
    total_shipping: string;
    total_shipping_tax: string;
    total_price: string;
    total_tax: string;
    tax_lines: Array<{
      name: string;
      price: string;
      rate: string;
    }>;
    currency_code: string;
    currency_symbol: string;
    currency_minor_unit: number;
    currency_decimal_separator: string;
    currency_thousand_separator: string;
    currency_prefix: string;
    currency_suffix: string;
  };
  shipping_address: Address;
  billing_address: Address;
  // extensions: any;
  // errors: any[];
  payment_requirements: string[];
}

// Cart Item
export interface CartItem {
  key: string;
  id: number;
  quantity: number;
  quantity_limits: {
    minimum: number;
    maximum: number;
    multiple_of: number;
    editable: boolean;
  };
  name: string;
  short_description: string;
  description: string;
  sku: string;
  low_stock_remaining: number | null;
  backorders_allowed: boolean;
  show_backorder_badge: boolean;
  sold_individually: boolean;
  permalink: string;
  images: Image[];
  variation: Array<{
    attribute: string;
    value: string;
  }>;
  prices: {
    price: string;
    regular_price: string;
    sale_price: string;
    price_range: {
      min_amount: string;
      max_amount: string;
    } | null;
    currency_code: string;
    currency_symbol: string;
    currency_minor_unit: number;
    currency_decimal_separator: string;
    currency_thousand_separator: string;
    currency_prefix: string;
    currency_suffix: string;
    raw_prices: {
      precision: number;
      price: string;
      regular_price: string;
      sale_price: string;
    };
  };
  totals: {
    line_subtotal: string;
    line_subtotal_tax: string;
    line_total: string;
    line_total_tax: string;
    currency_code: string;
    currency_symbol: string;
    currency_minor_unit: number;
    currency_decimal_separator: string;
    currency_thousand_separator: string;
    currency_prefix: string;
    currency_suffix: string;
  };
  catalog_visibility: string;
  // extensions: any;
  item_data: Array<{
    name: string;
    value: string;
  }>;
}

// Checkout
export interface CheckoutData {
  payment_method: string;
  payment_data?: Array<{ key: string; value: string }>;
  billing_address: Address;
  shipping_address: Address;
  customer_note?: string;
  // extensions?: any;
}

export interface User {
  id: number;
  email: string;
  username: string;
  first_name: string;
  last_name: string;
  token?: string;
}

export interface PaymentGateway {
  id: string;
  title: string;
  description: string;
  order: number;
  enabled: boolean;
  method_title: string;
  method_description: string;
  method_supports: string[];
  settings: Record<
    string,
    {
      id: string;
      label: string;
      description: string;
      type: string;
      value: string;
      default: string;
      tip: string;
      placeholder: string;
    }
  >;
  // _links?: any;
}

export interface ShippingMethod {
  id: string;
  title: string;
  description: string;
  order: number;
  enabled: boolean;
  method_id: string;
  method_title: string;
  method_description: string;
  // settings: Record<string, any>;
  // _links?: any;
}

export interface ShippingRate {
  package_id: number;
  name: string;
  destination: {
    address_1: string;
    address_2: string;
    city: string;
    state: string;
    postcode: string;
    country: string;
  };
  items: Array<{
    key: string;
    product_id: number;
    variation_id: number;
    quantity: number;
  }>;
  shipping_rates: Array<{
    rate_id: string;
    name: string;
    description: string;
    delivery_time: string;
    price: string;
    taxes: string;
    instance_id: number;
    method_id: string;
    meta_data: Array<{
      key: string;
      value: string;
    }>;
  }>;
}

export interface ShippingAddress {
  country: string;
  state?: string;
  postcode?: string;
  city?: string;
}

export interface ProductFiltersParam {
  // Pagination
  page?: number;
  per_page?: number;

  // Categories & Tags
  category?: string; // Slugs or IDs, comma-separated
  category_operator?: "in" | "not_in" | "and";
  tag?: string;
  tag_operator?: "in" | "not_in" | "and";

  // Search
  search?: string;

  // Price
  min_price?: number;
  max_price?: number;

  // Sorting
  orderby?: "date" | "modified" | "price" | "popularity" | "rating" | "title";
  order?: "asc" | "desc";

  // Status
  on_sale?: boolean;
  featured?: boolean;
  stock_status?: ("instock" | "outofstock" | "onbackorder")[];

  // Attributes (for color, size, etc.)
  attributes?: Array<{
    attribute: string;
    slug?: string;
    term_id?: number;
    operator?: "in" | "and";
  }>;
}
