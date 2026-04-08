# Desent

Desent is an interactive workspace studio built with Next.js. The current prototype focuses on a simple visual experience where users can explore and arrange items in a workspace-style interface.

## Getting Started

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Short Write-Up

I chose Next.js because I am currently building a social media platform with Golang and Next.js, so I am already familiar with the ecosystem and development flow. I also chose Tailwind CSS for the same reason: it helps me move quickly, keep styling consistent, and build UI efficiently without leaving the component structure.

My approach in this project was to keep the implementation practical and fast to iterate on. I focused on building a clean frontend structure first, with reusable components and a lightweight state flow that can be expanded later as the product grows.

If I had 2 more days, I would start integrating third-party services that are already relevant to my existing application stack, especially payments through Midtrans. That would allow the project to move closer to a real production-ready transaction flow instead of staying only as a visual prototype.

If I had 1 more week, I would expand the platform into a more complete marketplace system by adding consumer, producer, product, and transaction features. This would help the application owner analyze which products are the best-selling in the market, which items attract the most customer interest, and how demand changes over time.

I would also add digital wallet support such as GoPay and similar payment options, so customers would not always need to complete payment immediately on the same day. A balance or stored-value system would make transactions more flexible and more convenient for repeat users.

To make the platform more engaging, I would introduce a temporary rewards currency that acts like a bonus. Users could collect it through transactions and later use it to reduce rental costs. Once enough data has been collected, I would also build a recommendation feature to suggest products based on transaction behavior and demand patterns.

Authentication would be another important addition, since login and user accounts would help create a more personalized experience and encourage users to stay longer while browsing products. To improve communication, I would also add a chat feature that buyers can use to submit complaints or ask questions.

If a client does not respond within one hour, I would be interested in adding an AI assistant that can answer user questions based on structured application data such as products, transactions, and related records. On top of that, I would build dashboard-style analytics with charts showing how many items are rented each month, which items are rented most often, and when they are due.

## Deployment

This project is intended to be deployed on Vercel as a Next.js application.
