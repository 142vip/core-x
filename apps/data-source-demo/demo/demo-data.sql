-- data-source-demo 本地演示库
-- 使用方式：
--   createdb -h 127.0.0.1 -U root ds_demo
--   psql -h 127.0.0.1 -U root -d ds_demo -f demo/demo-data.sql

CREATE SCHEMA IF NOT EXISTS trade;
CREATE SCHEMA IF NOT EXISTS report;

CREATE TABLE IF NOT EXISTS trade.orders (
  id bigserial PRIMARY KEY,
  customer_id bigint NOT NULL,
  amount numeric(12, 2) NOT NULL,
  status varchar(16) NOT NULL,
  create_time timestamp NOT NULL
);
COMMENT ON TABLE trade.orders IS '订单主表';
COMMENT ON COLUMN trade.orders.id IS '订单 ID，主键';
COMMENT ON COLUMN trade.orders.customer_id IS '客户 ID';
COMMENT ON COLUMN trade.orders.amount IS '订单金额';
COMMENT ON COLUMN trade.orders.status IS '订单状态';
COMMENT ON COLUMN trade.orders.create_time IS '下单时间';

CREATE TABLE IF NOT EXISTS trade.order_items (
  id bigserial PRIMARY KEY,
  order_id bigint NOT NULL,
  product_id bigint NOT NULL,
  quantity integer NOT NULL,
  price numeric(12, 2) NOT NULL
);
COMMENT ON TABLE trade.order_items IS '订单明细表';
COMMENT ON COLUMN trade.order_items.id IS '明细 ID，主键';
COMMENT ON COLUMN trade.order_items.order_id IS '订单 ID';
COMMENT ON COLUMN trade.order_items.product_id IS '商品 ID';
COMMENT ON COLUMN trade.order_items.quantity IS '购买数量';
COMMENT ON COLUMN trade.order_items.price IS '成交单价';

CREATE TABLE IF NOT EXISTS trade.customers (
  id bigserial PRIMARY KEY,
  name varchar(64) NOT NULL,
  phone varchar(32),
  region varchar(64),
  created_at timestamp NOT NULL
);
COMMENT ON TABLE trade.customers IS '客户信息表';
COMMENT ON COLUMN trade.customers.id IS '客户 ID，主键';
COMMENT ON COLUMN trade.customers.name IS '客户名称';
COMMENT ON COLUMN trade.customers.phone IS '联系电话';
COMMENT ON COLUMN trade.customers.region IS '所属地区';
COMMENT ON COLUMN trade.customers.created_at IS '创建时间';

CREATE TABLE IF NOT EXISTS trade.products (
  id bigserial PRIMARY KEY,
  name varchar(64) NOT NULL,
  category varchar(32),
  price numeric(12, 2) NOT NULL,
  created_at timestamp NOT NULL
);
COMMENT ON TABLE trade.products IS '商品信息表';
COMMENT ON COLUMN trade.products.id IS '商品 ID，主键';
COMMENT ON COLUMN trade.products.name IS '商品名称';
COMMENT ON COLUMN trade.products.category IS '商品分类';
COMMENT ON COLUMN trade.products.price IS '商品单价';
COMMENT ON COLUMN trade.products.created_at IS '上架时间';

CREATE TABLE IF NOT EXISTS report.daily_sales (
  stat_date date PRIMARY KEY,
  amount numeric(14, 2) NOT NULL,
  order_count integer NOT NULL
);
COMMENT ON TABLE report.daily_sales IS '每日销售汇总';
COMMENT ON COLUMN report.daily_sales.stat_date IS '统计日期';
COMMENT ON COLUMN report.daily_sales.amount IS '销售金额';
COMMENT ON COLUMN report.daily_sales.order_count IS '订单数量';

DO $$
DECLARE
  rec record;
BEGIN
  IF NOT EXISTS (SELECT 1 FROM trade.orders) THEN
    FOR rec IN
      SELECT * FROM (VALUES
        (DATE '2026-07-29', 956),
        (DATE '2026-07-30', 1087),
        (DATE '2026-07-31', 1342),
        (DATE '2026-08-01', 1203),
        (DATE '2026-08-02', 986),
        (DATE '2026-08-03', 1156),
        (DATE '2026-08-04', 1284)
      ) AS t(dt, cnt)
    LOOP
      INSERT INTO trade.orders (customer_id, amount, status, create_time)
      SELECT
        (g % 500) + 1,
        round((((g * 37) % 990) + 10)::numeric, 2),
        (ARRAY['paid', 'pending', 'cancelled'])[1 + (g % 3)],
        rec.dt + ((g % 86400) * interval '1 second')
      FROM generate_series(1, rec.cnt) AS g;
    END LOOP;
  END IF;

  IF NOT EXISTS (SELECT 1 FROM trade.customers) THEN
    INSERT INTO trade.customers (name, phone, region, created_at) VALUES
      ('青禾数据科技有限公司', '13800001001', '浙江杭州', '2026-05-18 09:00:00'),
      ('上海云栖信息技术有限公司', '13800001002', '上海浦东', '2026-05-21 10:20:00'),
      ('南京金陵数据服务有限公司', '13800001003', '江苏南京', '2026-06-02 14:10:00'),
      ('苏州工业园区智造有限公司', '13800001004', '江苏苏州', '2026-06-15 11:00:00'),
      ('宁波港城物流有限公司', '13800001005', '浙江宁波', '2026-06-28 16:40:00');
  END IF;

  IF NOT EXISTS (SELECT 1 FROM trade.products) THEN
    INSERT INTO trade.products (name, category, price, created_at) VALUES
      ('数据集成平台授权', '软件授权', 12800.00, '2026-05-18 09:00:00'),
      ('数据治理服务包', '技术服务', 8600.00, '2026-05-20 09:00:00'),
      ('报表分析模块', '软件授权', 5200.00, '2026-05-25 09:00:00'),
      ('数据质量巡检', '技术服务', 3200.00, '2026-06-01 09:00:00');
  END IF;

  IF NOT EXISTS (SELECT 1 FROM trade.order_items) THEN
    INSERT INTO trade.order_items (order_id, product_id, quantity, price)
    SELECT o.id, (o.id % 4) + 1, (o.id % 3) + 1, p.price
    FROM trade.orders o
    JOIN trade.products p ON p.id = (o.id % 4) + 1
    WHERE o.id <= 200;
  END IF;

  IF NOT EXISTS (SELECT 1 FROM report.daily_sales) THEN
    INSERT INTO report.daily_sales (stat_date, amount, order_count)
    SELECT date(create_time) AS stat_date, sum(amount) AS amount, count(*)::int AS order_count
    FROM trade.orders
    GROUP BY date(create_time)
    ORDER BY stat_date;
  END IF;
END $$;
