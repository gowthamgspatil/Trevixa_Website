import pg from 'pg';

interface StripePaymentIntent {
  id: string;
  user_id: number;
  amount: number;
  currency: string;
  status: 'pending' | 'succeeded' | 'failed' | 'canceled';
  stripe_payment_intent_id: string;
  plan_id: string;
  created_at: string;
  updated_at: string;
}

export class PaymentModel {
  private pool: pg.Pool;

  constructor(pool: pg.Pool) {
    this.pool = pool;
  }

  async createPaymentIntent(
    userId: number,
    amount: number,
    planId: string,
    stripePaymentIntentId: string
  ): Promise<StripePaymentIntent> {
    const query = `
      INSERT INTO payment_intents (user_id, amount, currency, status, stripe_payment_intent_id, plan_id)
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING *;
    `;

    const result = await this.pool.query(query, [
      userId,
      amount,
      'USD',
      'pending',
      stripePaymentIntentId,
      planId,
    ]);

    return result.rows[0];
  }

  async updatePaymentStatus(
    stripePaymentIntentId: string,
    status: 'succeeded' | 'failed' | 'canceled'
  ): Promise<StripePaymentIntent> {
    const query = `
      UPDATE payment_intents
      SET status = $1, updated_at = CURRENT_TIMESTAMP
      WHERE stripe_payment_intent_id = $2
      RETURNING *;
    `;

    const result = await this.pool.query(query, [status, stripePaymentIntentId]);
    return result.rows[0];
  }

  async createSubscription(
    userId: number,
    planId: string,
    stripeCustomerId: string,
    stripeSubscriptionId: string,
    status: 'active' | 'trialing' | 'past_due' | 'canceled'
  ) {
    const query = `
      INSERT INTO subscriptions (user_id, plan_id, stripe_customer_id, stripe_subscription_id, status)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *;
    `;

    const result = await this.pool.query(query, [
      userId,
      planId,
      stripeCustomerId,
      stripeSubscriptionId,
      status,
    ]);

    return result.rows[0];
  }

  async getSubscription(userId: number) {
    const query = `
      SELECT s.*, p.name as plan_name, p.price
      FROM subscriptions s
      LEFT JOIN pricing_plans p ON s.plan_id = p.id
      WHERE s.user_id = $1 AND s.status != 'canceled'
      ORDER BY s.created_at DESC
      LIMIT 1;
    `;

    const result = await this.pool.query(query, [userId]);
    return result.rows[0] || null;
  }

  async updateSubscriptionStatus(
    stripeSubscriptionId: string,
    status: 'active' | 'trialing' | 'past_due' | 'canceled'
  ) {
    const query = `
      UPDATE subscriptions
      SET status = $1, updated_at = CURRENT_TIMESTAMP
      WHERE stripe_subscription_id = $2
      RETURNING *;
    `;

    const result = await this.pool.query(query, [status, stripeSubscriptionId]);
    return result.rows[0];
  }

  async getPricingPlans() {
    const query = `
      SELECT id, name, price, billing_period, features, stripe_price_id
      FROM pricing_plans
      WHERE active = true
      ORDER BY price ASC;
    `;

    const result = await this.pool.query(query);
    return result.rows;
  }

  async getPricingPlan(id: string) {
    const query = `
      SELECT id, name, price, billing_period, features, stripe_price_id
      FROM pricing_plans
      WHERE id = $1 AND active = true;
    `;

    const result = await this.pool.query(query, [id]);
    return result.rows[0] || null;
  }
}
