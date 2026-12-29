import { NextResponse } from "next/server";

const baseUrl = "https://pradevelopments.com.au";

export async function GET() {
  const llmsTxt = `# PRA Developments - LLMs.txt

## About
PRA Developments is a dynamic, family-owned real estate development firm operating across New Zealand and Australia. Founded by Ali and his two sons, Paiman and Arman, our Australian team develops homes in Perth, Western Australia.

## Website
${baseUrl}

## Contact
- Email: paiman@pradevelopments.com.au
- Australian contact details: ${baseUrl}/contact-us
- Location: Perth, Western Australia

## Services
- Property Development
- High-End Property Development
- Residential Property Development
- Townhouse Development
- Off-the-Plan Properties
- Investment Properties
- New Build Homes

## Key Pages
- Home: ${baseUrl}
- About: ${baseUrl}/about
- Properties: ${baseUrl}/properties
- Portfolio: ${baseUrl}/portfolio
- Resources: ${baseUrl}/resources
- Contact: ${baseUrl}/contact-us

## Social Media
- Facebook: https://www.facebook.com/pradevelopments
- Instagram: https://www.instagram.com/pradevelopments
- LinkedIn: https://www.linkedin.com/company/pradevelopments
- YouTube: https://www.youtube.com/pradevelopments

## Last Updated
${new Date().toISOString()}
`;

  return new NextResponse(llmsTxt, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}

