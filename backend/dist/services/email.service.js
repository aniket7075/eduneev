"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendWelcomeEmail = void 0;
const nodemailer_1 = __importDefault(require("nodemailer"));
const smtpEmail = process.env.SMTP_EMAIL || 'eduneevfirebase@gmail.com';
const smtpPass = process.env.SMTP_APP_PASSWORD || 'brlosmoraqobzjsu';
const portalUrl = process.env.PORTAL_URL || 'https://eduneev-3jy7.vercel.app';
const transporter = nodemailer_1.default.createTransport({
    service: 'gmail',
    auth: {
        user: smtpEmail,
        pass: smtpPass,
    },
});
const sendWelcomeEmail = (params) => __awaiter(void 0, void 0, void 0, function* () {
    if (!params.to || !params.to.includes('@'))
        return;
    const branchLine = params.branchName ? `<p style="margin: 4px 0; color: #475569;"><strong>Branch:</strong> ${params.branchName}</p>` : '';
    const html = `
    <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 560px; margin: 0 auto; border: 1px solid #E2E8F0; border-radius: 12px; overflow: hidden; background: #FFFFFF;">
      <div style="background: linear-gradient(135deg, #0A66C2, #2563EB); padding: 24px 28px; color: #FFFFFF;">
        <h2 style="margin: 0; font-size: 20px; font-weight: 700;">Welcome to EduNeev Kids Preschool</h2>
        <p style="margin: 6px 0 0 0; font-size: 13px; opacity: 0.9;">Your ${params.roleLabel} Portal Account is Ready</p>
      </div>
      <div style="padding: 24px 28px; color: #1E293B; line-height: 1.6;">
        <p style="margin-top: 0;">Dear <strong>${params.name || params.roleLabel}</strong>,</p>
        <p>Your <strong>${params.roleLabel}</strong> account has been created on EduNeev. You can now log in using the credentials below:</p>
        <div style="background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 8px; padding: 14px 18px; margin: 16px 0;">
          ${branchLine}
          <p style="margin: 4px 0; color: #0F172A;"><strong>Login Email:</strong> ${params.email}</p>
          <p style="margin: 4px 0; color: #0F172A;"><strong>Password:</strong> ${params.password}</p>
        </div>
        <p style="margin: 18px 0;">
          <a href="${portalUrl}/login" style="display: inline-block; background: #2563EB; color: #FFFFFF; text-decoration: none; padding: 10px 22px; border-radius: 8px; font-weight: 600;">Login to EduNeev Portal</a>
        </p>
        <p style="font-size: 12px; color: #64748B; margin-bottom: 0;">For security, please keep your credentials confidential.</p>
      </div>
    </div>
  `;
    try {
        yield transporter.sendMail({
            from: `"EduNeev Kids Preschool" <${smtpEmail}>`,
            to: params.to,
            subject: `Welcome to EduNeev - Your ${params.roleLabel} Account Credentials`,
            html,
        });
        console.log(`Welcome email sent to ${params.to} (${params.roleLabel})`);
    }
    catch (err) {
        console.error(`Failed to send welcome email to ${params.to}:`, (err === null || err === void 0 ? void 0 : err.message) || err);
    }
});
exports.sendWelcomeEmail = sendWelcomeEmail;
