import nodemailer from 'nodemailer';

const smtpEmail = process.env.SMTP_EMAIL || 'eduneevfirebase@gmail.com';
const smtpPass = process.env.SMTP_APP_PASSWORD || 'brlosmoraqobzjsu';
const portalUrl = process.env.PORTAL_URL || 'https://eduneev-3jy7.vercel.app';

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: smtpEmail,
    pass: smtpPass,
  },
});

export interface WelcomeEmailParams {
  to: string;
  name: string;
  roleLabel: 'Teacher' | 'Parent' | 'Staff' | 'Branch Admin';
  email: string;
  password: string;
  branchName?: string;
}

export const sendWelcomeEmail = async (params: WelcomeEmailParams): Promise<void> => {
  if (!params.to || !params.to.includes('@')) return;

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
    await transporter.sendMail({
      from: `"EduNeev Kids Preschool" <${smtpEmail}>`,
      to: params.to,
      subject: `Welcome to EduNeev - Your ${params.roleLabel} Account Credentials`,
      html,
    });
    console.log(`Welcome email sent to ${params.to} (${params.roleLabel})`);
  } catch (err: any) {
    console.error(`Failed to send welcome email to ${params.to}:`, err?.message || err);
  }
};
