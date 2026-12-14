/**
 * Outreach email template for prospective clients
 *
 * Uses dark text on white as base (forward-safe), with dark theme
 * applied via background-color on outer table.
 *
 * Recommended subject lines:
 * - "Quick idea for [Company]'s website"
 * - "I rebuilt your homepage — take a look"
 * - "[First Name], your competitors all look the same"
 * - "Something your site is missing"
 */

export function outreachEmail({
  firstName,
  companyName,
  area,
  previewUrl,
  previewImageUrl,
  senderName = 'Cecilia',
}: {
  firstName: string
  companyName: string
  area: string
  previewUrl: string
  previewImageUrl?: string
  senderName?: string
}) {
  const sitePreview = previewImageUrl
    ? `
              <!-- Site Preview -->
              <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="margin:0 0 28px 0;">
                <tr>
                  <td style="border-radius:12px;overflow:hidden;border:1px solid #e0e0ec;">
                    <a href="${previewUrl}" target="_blank" style="text-decoration:none;">
                      <img src="${previewImageUrl}" alt="${companyName} — new site preview" width="528" style="display:block;width:100%;height:auto;border-radius:12px;" />
                    </a>
                  </td>
                </tr>
              </table>
    `
    : ''

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Quick idea for ${companyName}</title>
</head>
<body style="margin:0;padding:0;background-color:#ffffff;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;color:#1a1a2e;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#ffffff;">
    <tr>
      <td align="center" style="padding:40px 20px;">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;">

          <!-- Logo on dark pill -->
          <tr>
            <td style="padding:0 0 32px 0;">
              <table role="presentation" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="background-color:#0a0a2e;border-radius:12px;padding:14px 20px;">
                    <img src="https://neurithm.dev/logo.png" alt="Neurithm" width="120" style="display:block;height:auto;" />
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Main Card -->
          <tr>
            <td style="background:#f8f8fc;border:1px solid #e0e0ec;border-radius:16px;padding:40px 36px;">

              <p style="color:#1a1a2e;font-size:17px;line-height:1.7;margin:0 0 24px 0;">
                ${firstName === 'there' || !firstName ? 'Hello,' : `Hi ${firstName},`}
              </p>

              <p style="color:#4a4a6a;font-size:16px;line-height:1.75;margin:0 0 20px 0;">
                I came across <strong style="color:#1a1a2e;">${companyName}</strong> and was impressed by your entrepreneurial approach to <strong style="color:#1a1a2e;">${area}</strong>. The problem is that your digital presence doesn't match the caliber of what you do.
              </p>

              <p style="color:#4a4a6a;font-size:16px;line-height:1.75;margin:0 0 20px 0;">
                So we built something. A custom redesign concept for <strong style="color:#1a1a2e;">${companyName}</strong> — modern, fast, mobile-first, with conversion-focused CTAs that turn visitors into booked consultations.
              </p>

              <p style="color:#1a1a2e;font-size:16px;line-height:1.75;margin:0 0 28px 0;font-weight:600;">
                Take a look — it's nearly ready to go live:
              </p>

${sitePreview}
              <!-- CTA Button -->
              <table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 0 32px 0;">
                <tr>
                  <td style="background:#7c5cfc;border-radius:10px;padding:16px 36px;">
                    <a href="${previewUrl}" target="_blank" style="color:#ffffff;font-size:16px;font-weight:600;text-decoration:none;display:inline-block;letter-spacing:0.3px;">
                      See ${companyName}'s New Site &#8594;
                    </a>
                  </td>
                </tr>
              </table>

              <p style="color:#4a4a6a;font-size:16px;line-height:1.75;margin:0 0 32px 0;">
                If it resonates, happy to walk you through it in 10 minutes. No pressure either way.
              </p>

              <!-- Signature -->
              <table role="presentation" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="border-top:1px solid #e0e0ec;padding-top:24px;">
                    <p style="color:#1a1a2e;font-size:15px;font-weight:600;margin:0 0 4px 0;">${senderName}</p>
                    <p style="color:#7c5cfc;font-size:13px;margin:0;letter-spacing:0.5px;">
                      Neurithm&nbsp;&nbsp;|&nbsp;&nbsp;<a href="https://neurithm.dev" style="color:#7c5cfc;text-decoration:none;">neurithm.dev</a>
                    </p>
                  </td>
                </tr>
              </table>

            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding:28px 0 0 0;text-align:center;">
              <p style="color:#9a9ab0;font-size:11px;margin:0;line-height:1.6;">
                AI Transformation, synchronized.
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
`
}
