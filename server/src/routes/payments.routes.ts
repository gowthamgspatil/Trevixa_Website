import Stripe from 'stripe';
import { Response, Request, Router } from 'express';
import { PaymentModel } from '../models/Payment.model.js';
import pg from 'pg';

const router = Router();
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '');
const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET || '';

const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
});

const paymentModel = new PaymentModel(pool);

// Create a payment intent for checkout
async function createPaymentIntent(req: Request, res: Response) {
  try {
    const { amount, planId, email } = req.body;
    const userId = (req as any).user?.id;

    if (!userId) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    if (!amount || !planId) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Create Stripe customer if it doesn't exist
    let customer = await stripe.customers.list({ email, limit: 1 });
    let customerId: string;

    if (customer.data.length > 0) {
      customerId = customer.data[0].id;
    } else {
      const newCustomer = await stripe.customers.create({
        email,
        metadata: { userId: String(userId) },
      });
      customerId = newCustomer.id;
    }

    // Create payment intent
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount * 100), // Convert to cents
      currency: 'USD',
      customer: customerId,
      metadata: {
        userId: String(userId),
        planId,
      },
    });

    // Save payment intent to database
    await paymentModel.createPaymentIntent(
      userId,
      amount,
      planId,
      paymentIntent.id
    );

    res.json({
      clientSecret: paymentIntent.client_secret,
      customerId,
    });
  } catch (error) {
    console.error('Payment intent error:', error);
    res.status(500).json({ error: 'Payment processing failed' });
  }
}

// Create a subscription
async function createSubscription(req: Request, res: Response) {
  try {
    const { planId, customerId } = req.body;
    const userId = (req as any).user?.id;

    if (!userId) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    if (!planId || !customerId) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Get pricing plan with Stripe price ID
    const plan = await paymentModel.getPricingPlan(planId);
    if (!plan) {
      return res.status(404).json({ error: 'Pricing plan not found' });
    }

    // Create Stripe subscription
    const subscription = await stripe.subscriptions.create({
      customer: customerId,
      items: [
        {
          price: plan.stripe_price_id,
        },
      ],
      payment_behavior: 'default_incomplete',
      expand: ['latest_invoice.payment_intent'],
    });

    // Save subscription to database
    await paymentModel.createSubscription(
      userId,
      planId,
      customerId,
      subscription.id,
      subscription.status as any
    );

    res.json({
      subscriptionId: subscription.id,
      clientSecret: (subscription.latest_invoice as any)?.payment_intent
        ?.client_secret,
    });
  } catch (error) {
    console.error('Subscription creation error:', error);
    res.status(500).json({ error: 'Subscription creation failed' });
  }
}

// Get pricing plans
async function getPricingPlans(req: Request, res: Response) {
  try {
    const plans = await paymentModel.getPricingPlans();
    res.json(plans);
  } catch (error) {
    console.error('Pricing plans error:', error);
    res.status(500).json({ error: 'Failed to fetch pricing plans' });
  }
}

// Get user subscription
async function getUserSubscription(req: Request, res: Response) {
  try {
    const userId = (req as any).user?.id;

    if (!userId) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const subscription = await paymentModel.getSubscription(userId);
    res.json(subscription || { message: 'No active subscription' });
  } catch (error) {
    console.error('Get subscription error:', error);
    res.status(500).json({ error: 'Failed to fetch subscription' });
  }
}

// Cancel subscription
async function cancelSubscription(req: Request, res: Response) {
  try {
    const userId = (req as any).user?.id;

    if (!userId) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const subscription = await paymentModel.getSubscription(userId);
    if (!subscription) {
      return res.status(404).json({ error: 'No active subscription' });
    }

    // Cancel on Stripe
    await stripe.subscriptions.update(subscription.stripe_subscription_id, {
      cancel_at_period_end: true,
    });

    res.json({ message: 'Subscription canceled successfully' });
  } catch (error) {
    console.error('Cancel subscription error:', error);
    res.status(500).json({ error: 'Failed to cancel subscription' });
  }
}

// Stripe webhook handler
async function handleWebhook(req: Request, res: Response) {
  const sig = req.headers['stripe-signature'] as string;

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(
      req.body,
      sig,
      endpointSecret
    );
  } catch (error) {
    console.error('Webhook signature verification failed:', error);
    return res.status(400).send(`Webhook Error: Invalid signature`);
  }

  // Handle different event types
  switch (event.type) {
    case 'payment_intent.succeeded':
      const paymentIntent = event.data.object as Stripe.PaymentIntent;
      await paymentModel.updatePaymentStatus(paymentIntent.id, 'succeeded');
      break;

    case 'payment_intent.payment_failed':
      const failedPayment = event.data.object as Stripe.PaymentIntent;
      await paymentModel.updatePaymentStatus(failedPayment.id, 'failed');
      break;

    case 'customer.subscription.created':
    case 'customer.subscription.updated':
      const subscription = event.data.object as Stripe.Subscription;
      await paymentModel.updateSubscriptionStatus(
        subscription.id,
        subscription.status as any
      );
      break;

    case 'customer.subscription.deleted':
      const deletedSub = event.data.object as Stripe.Subscription;
      await paymentModel.updateSubscriptionStatus(deletedSub.id, 'canceled');
      break;

    case 'invoice.payment_succeeded':
      // Subscription payment successful - optional: send email confirmation
      break;

    case 'invoice.payment_failed':
      // Subscription payment failed - optional: send email notification
      break;

    default:
      console.log(`Unhandled event type ${event.type}`);
  }

  res.json({ received: true });
}

// Route handlers
router.post('/checkout', createPaymentIntent);
router.post('/subscribe', createSubscription);
router.get('/plans', getPricingPlans);
router.get('/subscription', getUserSubscription);
router.post('/cancel', cancelSubscription);
router.post('/webhook', handleWebhook);

export default router;
