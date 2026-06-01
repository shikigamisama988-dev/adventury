import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    const { brand, email, vision } = await req.json();

    // Explicitly forcing Google's secure SSL port configurations
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true, // true for port 465
      auth: {
        user: "shikigamisama988@gmail.com",
        pass: "xsrlzvvyeabltzpj", 
      },
      tls: {
        rejectUnauthorized: false
      }
    });

    const mailOptions = {
      from: `"Adventury Web" <shikigamisama988@gmail.com>`,
      to: "shikigamisama988@gmail.com",
      subject: `🚨 New Adventury Lead: ${brand}`,
      text: `Brand Name: ${brand}\nClient Email: ${email}\n\nCampaign Vision:\n${vision}`,
    };

    await transporter.sendMail(mailOptions);
    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    // This will print the EXACT error message in your VS Code terminal window
    console.error("Nodemailer Error Details:", error);
    return NextResponse.json({ error: "Failed to send email" }, { status: 500 });
  }
}