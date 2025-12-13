import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  {
    question: "How are you different from simply accepting crypto to my own wallet?",
    answer: "Three ways: 1) Volatility Shield: We guarantee the ZAR/USD value at the moment of sale, protecting your business from price swings. 2) Automation: Our system handles tracking, reconciliation, and automated bank payouts, saving you hours of admin. 3) Compliance: We provide a full audit trail and operate within South African financial regulations, keeping your business secure and compliant.",
  },
  {
    question: "What are the *exact* fees? Are there any other costs?",
    answer: "Our standard fee is a flat 1.5% on the ZAR value of each successful transaction. There are no setup fees, no monthly subscriptions, no payout fees, and no hidden costs. For high-volume businesses, we offer custom pricing. The price you see is the price you pay.",
  },
  {
    question: "How secure is the platform for me and my customers?",
    answer: "Security is paramount. Customer payments are made from their own non-custodial wallets. Our platform uses industry-leading protocols for transaction processing and is partnered with Chainalysis for real-time risk monitoring. Your fiat payouts are handled via PayFast, a leading South African payment gateway.",
  },
  {
    question: "Can I choose to keep some of the crypto I receive?",
    answer: "Our core service is focused on risk-free fiat settlement. However, our Enterprise plan offers bespoke treasury management solutions, which can include options for holding a percentage of your revenue in digital assets like BTC, ETH, or stablecoins. Contact our sales team to discuss your specific needs.",
  },
  {
    question: "What does the integration process look like?",
    answer: "For platforms like Shopify or WooCommerce, it's as simple as installing our plugin and adding your API keys—you can be live in under 30 minutes. For custom websites or apps, our API is RESTful, well-documented, and comes with a sandbox environment. A developer can typically complete a basic integration in a single afternoon.",
  },
  {
    question: "Do my customers need to be EzeeVerse users?",
    answer: "No. Your customers can pay from any compatible cryptocurrency wallet they already use, such as MetaMask, Trust Wallet, or directly from exchanges like Luno or Binance. This maximizes convenience and removes friction at checkout.",
  },
];

export default function FaqSection() {
  return (
    <section id="faq" className="py-16 md:py-24 bg-secondary">
      <div className="container max-w-4xl mx-auto">
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">Your Questions, Answered.</h2>
          <p className="mt-4 text-lg text-foreground/80">
            We've compiled answers to the most common queries from merchants considering our platform. If your question isn't here, we're always ready to chat.
          </p>
        </div>
        <Accordion type="single" collapsible className="w-full mt-12 bg-background p-4 rounded-lg">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="text-lg text-left hover:no-underline">{faq.question}</AccordionTrigger>
              <AccordionContent className="text-base text-muted-foreground pt-2">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
