"use server"

import nodemailer from "nodemailer"
import { google } from "googleapis"
import { catchError } from "@/lib/utils"
import { GoogleAuthError } from "@/lib/errorClass"

//restricts email type to email templates that has been pre-defined
type EmailType = "EMAIL_VERIFICATION" | "RESET_PASSWORD" | "SET_PASSWORD"

type EmailContent = {
  subject: string
  body: string
  images: { filename: string; path: string; cid: string; }[] | undefined;
}

const REDIRECT_URI = "https://developers.google.com/oauthplayground"

//using google mail api oauth to send email
const oAuth2Client = new google.auth.OAuth2(process.env.GOOGLE_CLIENT_ID2!, process.env.GOOGLE_CLIENT_SECRET2!, REDIRECT_URI)
oAuth2Client.setCredentials({ refresh_token: process.env.GOOGLE_REFRESH_TOKEN! })

//using refresh token to generate access token for access gmail api
const [error, accessTokenResponse] = await catchError(oAuth2Client.getAccessToken())

if (error) {
  throw new GoogleAuthError(error)
}

const accessToken = accessTokenResponse?.token || ""

//handling exception for access token
if (!accessToken) {
  throw new GoogleAuthError("Google access token is invalid");
}

//transporter details for nodemailer to send email from designated gmail
const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      type: "OAuth2",
      user: "guruhub.dev@gmail.com",
      clientId: process.env.GOOGLE_CLIENT_ID2!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET2!,
      refreshToken: process.env.GOOGLE_REFRESH_TOKEN!,
      accessToken: accessToken
    },
  });

//Returns email template based to be sent
export async function generateEmailContent (
  type: EmailType,
  token?: string
): Promise<EmailContent> {
  let subject = ""
  let body = ""
  let images

  switch (type) {
    case "EMAIL_VERIFICATION":
      subject = "GuruHub: Verify your email"
      body = `
          <div>
            <center>
              <h1 style='color:#78350f; font-family:Georgia, serif;'><b>GuruHub</b></h1>
              <div>
                <div><img src='cid:guru' style='width:300px;height:300px;'/></div>
                <h1 style='color:black'><b>Verify your email</b></h1>
                <p style='color:black'>Enter the following verification code when prompted</p>
                <h1 style='font-size: 40px; color:black'><b>${token}</b></h1>
                <p style='color:black'>To protect your account, do not share this code</p>
                <p style='color:black'><b>Kindly ignore this mail if you didn't request this</b></p>
              </div>
            </center>
          </div>`
      images = [{
        filename: "guru.jpg",
        path: 'public/guru.jpg',
        cid: "guru"
         }]
      break;
      
      case "RESET_PASSWORD":
      
      //TODO needs to change base url during production launch
      const resetLink = `http://localhost:3000/reset-password?token=${token}`

      subject = "GuruHub: Reset your password"
      body = `
          <div>
            <center>
              <h1 style='color:#78350f; font-family:Georgia, serif;'><b>GuruHub</b></h1>
            </center>
              <div style='width: 540px; margin: auto; font-size: 15px;'>
                <p style='color:black'>You’re receiving this email because you requested a password reset for your user account at GuruHub.</p>
                <br>
                <p style='color:black'>Please go to the following page and choose a new password:</p>
                <a href='${resetLink}'>${resetLink}</a>
                <br>
                <p style='color:black'>If the above link does not work, copy and paste the link manually into your browser.</p>
                <br>
                <p style='color:black'>Thanks for using our site!</p>
                <p style='color:black'>GuruHub Team</p>
              </div>          
          </div>`
      break;
      
      case "SET_PASSWORD":
        
      //TODO needs to change base url during production launch
      const setLink = `http://localhost:3000/set-password?token=${token}`

      subject = "GuruHub: Set your password"
      body = `
          <div>
            <center>
              <h1 style='color:#78350f; font-family:Georgia, serif;'><b>GuruHub</b></h1>
            </center>
              <div style='width: 540px; margin: auto; font-size: 15px;'>
                <p style='color:black'>You’re receiving this email because you requested a password reset for your user account at GuruHub.</p>
                <br>
                <p style='color:black'>Please go to the following page and choose a new password:</p>
                <a href='${setLink}'>${setLink}</a>
                <br>
                <p style='color:black'>If the above link does not work, copy and paste the link manually into your browser.</p>
                <br>
                <p style='color:black'>Thanks for using our site!</p>
                <p style='color:black'>GuruHub Team</p>
              </div>          
          </div>`
      break;


      default:
        throw new Error("Invalid email type")
  }


  return { subject, body, images }
}

//send email via transporter
export const sendEmail = async (emailContent: EmailContent, sendTo: string) => {
  const mailOptions = {
    from: "guruhub.dev@gmail.com",
    to: sendTo,
    html: emailContent.body,
    subject: emailContent.subject,
    attachments: emailContent.images
  }

  transporter.sendMail(mailOptions, (error: Error | null, info: nodemailer.SentMessageInfo | undefined) => {
    if(error) return console.log(error);
    
    console.log('Email sent: ', info);
  })
}