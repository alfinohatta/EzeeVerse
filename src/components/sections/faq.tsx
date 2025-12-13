import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  {
    question: "How do you protect me from crypto's price volatility?",
    answer: "This is our core value proposition. The moment your customer pays, we lock in the ZAR or USD value of the transaction. The crypto amount they send is irrelevant to you. Whether the market goes up or down 10% in the next five minutes, you receive the exact fiat value you charged, guaranteed. We absorb 100% of the volatility risk.",
  },
  {
    question: "What are the *total* costs? Are there any hidden fees?",
    answer: "We believe in radical transparency. Our Standard plan is a flat 1.5% fee on the ZAR value of each successful transaction. That's it. There are no setup fees, no monthly subscriptions, no PCI compliance fees, and no extra charges for payouts. For high-volume businesses on our Enterprise plan, this fee is lower. The price you see is the only price you pay.",
  },
  {
    question: "How does the settlement process actually work?",
    answer: "It's fully automated. Throughout the day, your crypto transactions accumulate in your EzeeVerse merchant account. At the end of the business day, our system automatically converts the total balance to your chosen currency (ZAR/USD) and initiates a payout via our secure banking partners. The funds reflect in your corporate bank account the next business day.",
  },
  {
    question: "Is this compliant with South African financial regulations?",
    answer: "Absolutely. We work closely with legal and financial experts to ensure our platform operates in full compliance with the FIC Act and other relevant South African financial regulations. We partner with industry leaders like Chainalysis for AML/CFT transaction monitoring, providing a full audit trail for your peace of mind.",
  },
  {
    question: "What is the technical integration process for a custom website?",
    answer: "Our platform is built API-first. Integration is a straightforward process for any competent developer. It involves making a RESTful API call from your backend to generate a unique payment address and amount for each order. You then display this as a QR code or details on your frontend. We provide comprehensive documentation, SDKs, and a live sandbox environment to make the process as smooth as possible.",
  },
  {
    question: "Do my customers need an EzeeVerse account to pay me?",
    answer: "No, and this is a crucial point. Your customers can pay you from any cryptocurrency wallet or exchange they already use and trust, including Luno, Binance, MetaMask, Trust Wallet, and hundreds more. This 'open loop' approach maximizes convenience and removes all friction at the point of sale.",
  },
];

export default function FaqSection() {
  return (
    <section id="faq" className="py-16 md:py-24 bg-secondary/50">
      <div className="container max-w-4xl mx-auto">
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">Frequently Asked Questions</h2>
          <p className="mt-4 text-lg text-foreground/80">
            Here are direct answers to the most common and important questions we receive from prospective merchants. If your query isn't here, our team is ready to provide a detailed response.
          </p>
        </div>
        <Accordion type="single" collapsible className="w-full mt-12 bg-background/50 p-4 rounded-lg backdrop-blur-sm shadow-lg">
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
