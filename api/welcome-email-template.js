/* =============================================
   WELCOME-EMAIL-TEMPLATE.JS
   "Welcome home" — the editorial redesign of the Her Digital Playbook
   welcome email. A calm, magazine-style letter instead of a stack of
   coloured cards: deep plum and gold, large italic serif headlines,
   one cover-led feature, and a personal letter from Princess.

   Two placeholders are swapped by api/subscribe.js at send time,
   exactly as before — nothing about the sending logic changed:

     {{SUBSCRIBER_NAME}}   -> the subscriber's real name
     {{UNSUBSCRIBE_URL}}   -> their real unsubscribe link

   Built for real email clients (Gmail, Gmail mobile, Outlook, Apple
   Mail, Yahoo):
   - Every layout is a role="presentation" table, 600px wide, with
     solid bgcolor fallbacks, so it holds up without CSS support.
   - The only images are three article/tool covers. Each has alt text
     and a coloured fallback, so the email still reads well if the
     subscriber's client blocks images.
   - Headlines use Playfair Display where the client allows web fonts
     (Apple Mail, iOS Mail) and fall back to Georgia everywhere else.
   ============================================= */

export const WELCOME_EMAIL_TEMPLATE = `<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta http-equiv="X-UA-Compatible" content="IE=edge">
<meta name="color-scheme" content="light">
<meta name="supported-color-schemes" content="light">
<title>Welcome home to Her Digital Playbook</title>
<!--[if mso]>
<style type="text/css">
  body, table, td, p, a { font-family: Georgia, 'Times New Roman', serif !important; }
</style>
<![endif]-->
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;1,500;1,600&display=swap" rel="stylesheet">
<style type="text/css">
  body { margin:0; padding:0; -webkit-text-size-adjust:100%; -ms-text-size-adjust:100%; background-color:#F3E6DF; }
  table { border-collapse:collapse; mso-table-lspace:0pt; mso-table-rspace:0pt; }
  img { border:0; line-height:100%; outline:none; text-decoration:none; -ms-interpolation-mode:bicubic; }
  a { text-decoration:none; }
  .display { font-family:'Playfair Display', Georgia, 'Times New Roman', serif; }
  @media only screen and (max-width:620px) {
    .shell { width:100% !important; }
    .gutter { padding-left:24px !important; padding-right:24px !important; }
    .hero-title { font-size:42px !important; line-height:1.08 !important; }
    .h2 { font-size:28px !important; line-height:1.15 !important; }
    .stack { display:block !important; width:100% !important; }
    .stack-pad { padding:0 0 18px 0 !important; }
    .cover-feature { width:230px !important; max-width:70% !important; height:auto !important; }
    .cover-pick { width:100% !important; max-width:100% !important; height:auto !important; }
    .pick-l { padding:0 8px 0 0 !important; }
    .pick-r { padding:0 0 0 8px !important; }
    .pick-title { font-size:17px !important; }
    .row-title { display:block !important; width:100% !important; padding:18px 0 4px 0 !important; }
    .row-body { display:block !important; width:100% !important; padding:0 0 18px 0 !important; }
    .btn-wide a { display:block !important; }
  }
</style>
</head>
<body style="margin:0;padding:0;background-color:#F3E6DF;">

  <!-- Preheader (hidden preview text) -->
  <div style="display:none;max-height:0;overflow:hidden;mso-hide:all;font-size:1px;line-height:1px;color:#F3E6DF;">
    {{SUBSCRIBER_NAME}}, you're in. Here is what to expect, and the one guide I'd read first.&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;
  </div>

  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#F3E6DF" style="background-color:#F3E6DF;">
    <tr>
      <td align="center" style="padding:28px 12px 36px;">

        <table role="presentation" class="shell" width="600" cellpadding="0" cellspacing="0" border="0" style="width:600px;max-width:600px;">

          <!-- ============ MASTHEAD ============ -->
          <tr>
            <td align="center" style="padding:0 0 22px;">
              <a href="https://herdigitalplaybook.com/" style="text-decoration:none;">
                <span class="display" style="font-family:'Playfair Display',Georgia,'Times New Roman',serif;font-style:italic;font-size:30px;line-height:1;color:#3A1B32;">Her</span><span style="font-family:Georgia,serif;font-size:15px;color:#EC5C82;">&nbsp;&#9825;</span>
              </a>
              <div style="font-family:Arial,Helvetica,sans-serif;font-size:11px;letter-spacing:5px;line-height:1.6;color:#7A5A68;padding-top:4px;">DIGITAL PLAYBOOK</div>
            </td>
          </tr>

          <!-- ============ HERO ============ -->
          <tr>
            <td bgcolor="#2B1026" class="gutter" style="background-color:#2B1026;padding:64px 48px 56px;border-radius:6px 6px 0 0;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td style="padding:0 0 30px;">
                    <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td width="44" height="2" bgcolor="#C9A253" style="width:44px;height:2px;line-height:2px;font-size:0;background-color:#C9A253;">&nbsp;</td></tr></table>
                  </td>
                </tr>
                <tr>
                  <td>
                    <h1 class="hero-title display" style="margin:0;font-family:'Playfair Display',Georgia,'Times New Roman',serif;font-style:italic;font-weight:500;font-size:52px;line-height:1.05;letter-spacing:-0.5px;color:#FFF3EC;">Welcome home, {{SUBSCRIBER_NAME}}.</h1>
                  </td>
                </tr>
                <tr>
                  <td style="padding:26px 0 0;">
                    <p style="margin:0;font-family:Georgia,'Times New Roman',serif;font-size:18px;line-height:1.7;color:#EBD3DD;">You've just joined the Her Digital Playbook Girl Gang: women building income, careers and options, one practical move at a time. I'm really glad you're here.</p>
                  </td>
                </tr>
                <tr>
                  <td style="padding:34px 0 0;">
                    <table role="presentation" class="btn-wide" cellpadding="0" cellspacing="0" border="0">
                      <tr>
                        <td align="center" bgcolor="#EC5C82" style="background-color:#EC5C82;border-radius:40px;">
                          <a href="https://herdigitalplaybook.com/blog/first-2000-online.html" style="display:inline-block;padding:16px 34px;font-family:Arial,Helvetica,sans-serif;font-size:15px;font-weight:bold;letter-spacing:0.3px;color:#FFFFFF;">Start with the $2,000 guide</a>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- ============ WHAT YOU'LL FIND HERE ============ -->
          <tr>
            <td bgcolor="#FFFAF6" class="gutter" style="background-color:#FFFAF6;padding:52px 48px 14px;">
              <h2 class="h2 display" style="margin:0 0 6px;font-family:'Playfair Display',Georgia,'Times New Roman',serif;font-style:italic;font-weight:500;font-size:32px;line-height:1.15;color:#3A1B32;">What lands in your inbox</h2>
              <p style="margin:0 0 26px;font-family:Georgia,'Times New Roman',serif;font-size:16px;line-height:1.7;color:#6E5461;">Practical, honest and written for real life. No gurus, no guaranteed riches.</p>

              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr><td colspan="2" height="1" bgcolor="#E9D5CC" style="height:1px;line-height:1px;font-size:0;background-color:#E9D5CC;">&nbsp;</td></tr>
                <tr>
                  <td class="row-title" width="168" valign="top" style="width:168px;padding:20px 16px 20px 0;font-family:Georgia,'Times New Roman',serif;font-style:italic;font-size:20px;line-height:1.3;color:#7A2039;">Money moves</td>
                  <td class="row-body" valign="top" style="padding:21px 0 20px;font-family:Georgia,'Times New Roman',serif;font-size:15px;line-height:1.65;color:#4F3A45;">Realistic ways to earn online, grow your income and open new income streams.</td>
                </tr>
                <tr><td colspan="2" height="1" bgcolor="#E9D5CC" style="height:1px;line-height:1px;font-size:0;background-color:#E9D5CC;">&nbsp;</td></tr>
                <tr>
                  <td class="row-title" width="168" valign="top" style="width:168px;padding:20px 16px 20px 0;font-family:Georgia,'Times New Roman',serif;font-style:italic;font-size:20px;line-height:1.3;color:#7A2039;">Career glow-ups</td>
                  <td class="row-body" valign="top" style="padding:21px 0 20px;font-family:Georgia,'Times New Roman',serif;font-size:15px;line-height:1.65;color:#4F3A45;">CV and LinkedIn advice, salary negotiation, remote work and roles beyond your borders.</td>
                </tr>
                <tr><td colspan="2" height="1" bgcolor="#E9D5CC" style="height:1px;line-height:1px;font-size:0;background-color:#E9D5CC;">&nbsp;</td></tr>
                <tr>
                  <td class="row-title" width="168" valign="top" style="width:168px;padding:20px 16px 20px 0;font-family:Georgia,'Times New Roman',serif;font-style:italic;font-size:20px;line-height:1.3;color:#7A2039;">Digital skills</td>
                  <td class="row-body" valign="top" style="padding:21px 0 20px;font-family:Georgia,'Times New Roman',serif;font-size:15px;line-height:1.65;color:#4F3A45;">AI, freelancing, virtual assistance and content creation: skills that actually pay.</td>
                </tr>
                <tr><td colspan="2" height="1" bgcolor="#E9D5CC" style="height:1px;line-height:1px;font-size:0;background-color:#E9D5CC;">&nbsp;</td></tr>
                <tr>
                  <td class="row-title" width="168" valign="top" style="width:168px;padding:20px 16px 20px 0;font-family:Georgia,'Times New Roman',serif;font-style:italic;font-size:20px;line-height:1.3;color:#7A2039;">Business ideas</td>
                  <td class="row-body" valign="top" style="padding:21px 0 20px;font-family:Georgia,'Times New Roman',serif;font-size:15px;line-height:1.65;color:#4F3A45;">Digital products, online businesses and personal brands built around what you already know.</td>
                </tr>
                <tr><td colspan="2" height="1" bgcolor="#E9D5CC" style="height:1px;line-height:1px;font-size:0;background-color:#E9D5CC;">&nbsp;</td></tr>
                <tr>
                  <td class="row-title" width="168" valign="top" style="width:168px;padding:20px 16px 20px 0;font-family:Georgia,'Times New Roman',serif;font-style:italic;font-size:20px;line-height:1.3;color:#7A2039;">Opportunities</td>
                  <td class="row-body" valign="top" style="padding:21px 0 20px;font-family:Georgia,'Times New Roman',serif;font-size:15px;line-height:1.65;color:#4F3A45;">Jobs, fellowships, scholarships and grants worth your time, wherever you live.</td>
                </tr>
                <tr><td colspan="2" height="1" bgcolor="#E9D5CC" style="height:1px;line-height:1px;font-size:0;background-color:#E9D5CC;">&nbsp;</td></tr>
                <tr>
                  <td class="row-title" width="168" valign="top" style="width:168px;padding:20px 16px 20px 0;font-family:Georgia,'Times New Roman',serif;font-style:italic;font-size:20px;line-height:1.3;color:#7A2039;">Tools and templates</td>
                  <td class="row-body" valign="top" style="padding:21px 0 20px;font-family:Georgia,'Times New Roman',serif;font-size:15px;line-height:1.65;color:#4F3A45;">Calculators, checklists, guides and prompts you can use the same day.</td>
                </tr>
                <tr><td colspan="2" height="1" bgcolor="#E9D5CC" style="height:1px;line-height:1px;font-size:0;background-color:#E9D5CC;">&nbsp;</td></tr>
              </table>
            </td>
          </tr>

          <!-- ============ BIG-SIS NOTE ============ -->
          <tr>
            <td bgcolor="#FFFAF6" class="gutter" style="background-color:#FFFAF6;padding:30px 48px 52px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td width="3" bgcolor="#EC5C82" style="width:3px;background-color:#EC5C82;font-size:0;line-height:0;">&nbsp;</td>
                  <td style="padding:4px 0 4px 26px;">
                    <p class="display" style="margin:0 0 14px;font-family:'Playfair Display',Georgia,'Times New Roman',serif;font-style:italic;font-weight:500;font-size:27px;line-height:1.3;color:#3A1B32;">Don't wait until you feel completely ready.</p>
                    <p style="margin:0;font-family:Georgia,'Times New Roman',serif;font-size:16px;line-height:1.75;color:#5C4650;">The woman who starts with one skill, one idea, one application or one small offer today can be in a very different financial position a year from now. You don't need everything figured out. You just need to start making better moves.</p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- ============ START HERE (FEATURE) ============ -->
          <tr>
            <td bgcolor="#F8E3E7" class="gutter" style="background-color:#F8E3E7;padding:52px 48px 22px;">
              <h2 class="h2 display" style="margin:0 0 26px;font-family:'Playfair Display',Georgia,'Times New Roman',serif;font-style:italic;font-weight:500;font-size:32px;line-height:1.15;color:#3A1B32;">If you only read one thing this week</h2>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td class="stack stack-pad" width="214" valign="top" style="width:214px;padding:0 26px 0 0;">
                    <a href="https://herdigitalplaybook.com/blog/first-2000-online.html">
                      <img class="cover-feature" src="https://res.cloudinary.com/s9jk4ddk/image/upload/w_428,q_auto,f_jpg/v1786870402/file_00000000a1e481f4b8afbef41a657059_xowqqd.png" width="214" alt="Cover of the guide: Let's make your first $2,000 online" style="display:block;width:214px;max-width:100%;height:auto;border-radius:10px;background-color:#EC5C82;">
                    </a>
                  </td>
                  <td class="stack" valign="top" style="padding:2px 0 0;">
                    <p class="display" style="margin:0 0 12px;font-family:'Playfair Display',Georgia,'Times New Roman',serif;font-style:italic;font-weight:500;font-size:24px;line-height:1.25;color:#7A2039;">Let's make your first $2,000 online</p>
                    <p style="margin:0 0 20px;font-family:Georgia,'Times New Roman',serif;font-size:15px;line-height:1.7;color:#4F3A45;">A calm, step-by-step plan for your first real online income: what to sell, who to sell it to, how to price it and how to get paid safely. It's the guide I'd hand you first.</p>
                    <a href="https://herdigitalplaybook.com/blog/first-2000-online.html" style="font-family:Arial,Helvetica,sans-serif;font-size:14px;font-weight:bold;color:#7A2039;border-bottom:2px solid #EC5C82;padding-bottom:2px;">Read the guide</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- ============ TWO MORE PICKS ============ -->
          <tr>
            <td bgcolor="#F8E3E7" class="gutter" style="background-color:#F8E3E7;padding:30px 48px 56px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr><td height="1" bgcolor="#EBC3CD" style="height:1px;line-height:1px;font-size:0;background-color:#EBC3CD;">&nbsp;</td></tr>
              </table>
              <p style="margin:26px 0 22px;font-family:Georgia,'Times New Roman',serif;font-style:italic;font-size:18px;line-height:1.5;color:#5C4650;">And when you want a little more:</p>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td class="pick-l" width="50%" valign="top" style="width:50%;padding:0 12px 0 0;">
                    <a href="https://herdigitalplaybook.com/how-to-make-a-living-online-without-showing-your-face">
                      <img class="cover-pick" src="https://res.cloudinary.com/s9jk4ddk/image/upload/w_500,q_auto,f_jpg/v1790669353/file_00000000f12081f485f48daeabb7f720_ytogww.png" width="250" alt="Cover of the guide: How to make a living online without showing your face" style="display:block;width:100%;max-width:250px;height:auto;border-radius:10px;background-color:#C9A253;">
                    </a>
                    <p class="display pick-title" style="margin:14px 0 6px;font-family:'Playfair Display',Georgia,'Times New Roman',serif;font-style:italic;font-weight:500;font-size:19px;line-height:1.3;color:#3A1B32;">Earn without showing your face</p>
                    <p style="margin:0 0 10px;font-family:Georgia,'Times New Roman',serif;font-size:14px;line-height:1.6;color:#5C4650;">Faceless income models, compared honestly.</p>
                    <a href="https://herdigitalplaybook.com/how-to-make-a-living-online-without-showing-your-face" style="font-family:Arial,Helvetica,sans-serif;font-size:13px;font-weight:bold;color:#7A2039;border-bottom:2px solid #EC5C82;padding-bottom:2px;">Read the guide</a>
                  </td>
                  <td class="pick-r" width="50%" valign="top" style="width:50%;padding:0 0 0 12px;">
                    <a href="https://herdigitalplaybook.com/tools/freelance-rate-calculator.html">
                      <img class="cover-pick" src="https://res.cloudinary.com/s9jk4ddk/image/upload/w_500,q_auto,f_jpg/v1785067838/file_00000000d74481f491ee4f73866522df_m1irsi.png" width="250" alt="Cover of the free Freelance Rate Calculator" style="display:block;width:100%;max-width:250px;height:auto;border-radius:10px;background-color:#4A2545;">
                    </a>
                    <p class="display pick-title" style="margin:14px 0 6px;font-family:'Playfair Display',Georgia,'Times New Roman',serif;font-style:italic;font-weight:500;font-size:19px;line-height:1.3;color:#3A1B32;">Price your work with confidence</p>
                    <p style="margin:0 0 10px;font-family:Georgia,'Times New Roman',serif;font-size:14px;line-height:1.6;color:#5C4650;">The free Freelance Rate Calculator.</p>
                    <a href="https://herdigitalplaybook.com/tools/freelance-rate-calculator.html" style="font-family:Arial,Helvetica,sans-serif;font-size:13px;font-weight:bold;color:#7A2039;border-bottom:2px solid #EC5C82;padding-bottom:2px;">Try the tool</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- ============ WHEREVER YOU ARE ============ -->
          <tr>
            <td align="center" bgcolor="#4A2545" class="gutter" style="background-color:#4A2545;padding:58px 48px;">
              <p class="display" style="margin:0;font-family:'Playfair Display',Georgia,'Times New Roman',serif;font-style:italic;font-weight:500;font-size:26px;line-height:1.55;color:#F6C9D6;">From Lagos to London.<br>From Accra to Toronto.<br>From Nairobi to New York.</p>
              <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:26px auto 22px;"><tr><td width="44" height="2" bgcolor="#C9A253" style="width:44px;height:2px;line-height:2px;font-size:0;background-color:#C9A253;">&nbsp;</td></tr></table>
              <p style="margin:0 auto;max-width:420px;font-family:Georgia,'Times New Roman',serif;font-size:16px;line-height:1.75;color:#EBD3DD;">Wherever you are, you're welcome here. This is women supporting women: sharing opportunities, learning new skills and making smarter money moves together. No gatekeeping, no judgment.</p>
            </td>
          </tr>

          <!-- ============ PERSONAL LETTER ============ -->
          <tr>
            <td bgcolor="#FFFAF6" class="gutter" style="background-color:#FFFAF6;padding:56px 48px 20px;">
              <p style="margin:0 0 18px;font-family:Georgia,'Times New Roman',serif;font-size:17px;line-height:1.8;color:#3F2B36;">Please don't think you have to become a completely different person to build the life you want.</p>
              <p style="margin:0 0 18px;font-family:Georgia,'Times New Roman',serif;font-size:17px;line-height:1.8;color:#3F2B36;">You don't need to hustle around the clock. You don't need to know everything. You don't need to compare your chapter one to someone else's chapter twenty.</p>
              <p style="margin:0 0 26px;font-family:Georgia,'Times New Roman',serif;font-size:17px;line-height:1.8;color:#3F2B36;">We're building this on purpose, <em style="color:#7A2039;">one skill, one opportunity, one money move and one brave decision at a time.</em></p>
              <p style="margin:0 0 4px;font-family:Georgia,'Times New Roman',serif;font-size:17px;line-height:1.8;color:#3F2B36;">Welcome to the Girl Gang. We're so glad you're here.</p>
              <p class="display" style="margin:22px 0 0;font-family:'Playfair Display',Georgia,'Times New Roman',serif;font-style:italic;font-weight:500;font-size:30px;line-height:1.1;color:#7A2039;">Princess</p>
              <p style="margin:6px 0 0;font-family:Georgia,'Times New Roman',serif;font-size:14px;line-height:1.6;color:#7A5A68;">Her Digital Playbook, your digital big sis on money, careers, business and opportunities.</p>
            </td>
          </tr>

          <!-- ============ P.S. ============ -->
          <tr>
            <td bgcolor="#FFFAF6" class="gutter" style="background-color:#FFFAF6;padding:20px 48px 52px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr><td height="1" bgcolor="#E9D5CC" style="height:1px;line-height:1px;font-size:0;background-color:#E9D5CC;">&nbsp;</td></tr>
              </table>
              <p style="margin:22px 0 0;font-family:Georgia,'Times New Roman',serif;font-size:15px;line-height:1.75;color:#5C4650;"><strong style="color:#3A1B32;">P.S.</strong> Save this email. You never know which little idea inside Her Digital Playbook will become your next big money move. And if it landed in Promotions, drag it to Primary (in the Gmail app: tap the three dots, choose Move to, then Primary) so the next one finds you easily.</p>
            </td>
          </tr>

          <!-- ============ FOOTER ============ -->
          <tr>
            <td align="center" bgcolor="#2B1026" class="gutter" style="background-color:#2B1026;padding:42px 32px;border-radius:0 0 6px 6px;">
              <p class="display" style="margin:0 0 18px;font-family:'Playfair Display',Georgia,'Times New Roman',serif;font-style:italic;font-size:22px;line-height:1.2;color:#F6C9D6;">Her&nbsp;&#9825;&nbsp;Digital Playbook</p>
              <p style="margin:0 0 18px;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:2;color:#D9BFCB;">
                <a href="https://herdigitalplaybook.com/" style="color:#D9BFCB;">Home</a>&nbsp;&nbsp;&nbsp;
                <a href="https://herdigitalplaybook.com/#articles" style="color:#D9BFCB;">Articles</a>&nbsp;&nbsp;&nbsp;
                <a href="https://herdigitalplaybook.com/#tools" style="color:#D9BFCB;">Free tools</a>&nbsp;&nbsp;&nbsp;
                <a href="https://herdigitalplaybook.com/pages/about.html" style="color:#D9BFCB;">About</a>&nbsp;&nbsp;&nbsp;
                <a href="https://herdigitalplaybook.com/pages/contact.html" style="color:#D9BFCB;">Contact</a>
              </p>
              <p style="margin:0 0 6px;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.6;color:#A98A9B;">You're receiving this because you joined the Her Digital Playbook Girl Gang.</p>
              <p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.6;">
                <a href="{{UNSUBSCRIBE_URL}}" style="color:#A98A9B;text-decoration:underline;">Unsubscribe</a>
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
