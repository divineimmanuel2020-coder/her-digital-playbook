/* =============================================
   WELCOME-EMAIL-TEMPLATE.JS
   "Welcome to the Girl Gang" — the brand-led redesign of the Her Digital
   Playbook welcome email. Bold type, full-bleed colour blocks, a poster
   hero, a stats strip, a quiz preview and cover-led recommendations,
   in the Her Digital Playbook palette (plum, raspberry, blush, gold,
   butter yellow and lilac).

   Two placeholders are swapped by api/subscribe.js at send time,
   exactly as before — nothing about the sending logic changed:

     {{SUBSCRIBER_NAME}}   -> the subscriber's real name
     {{UNSUBSCRIBE_URL}}   -> their real unsubscribe link

   How it is built:
   - The big typographic artwork (hero, banners, stats, quiz card, icons,
     signature) lives in /assets/email/ on herdigitalplaybook.com and is
     loaded as images. Every image has alt text that says the same thing,
     so the email still reads properly with images switched off.
   - Everything that must work without images is live text: the
     greeting with the subscriber's name, every paragraph, every button
     and every link, plus the unsubscribe link.
   - Layout is 600px, single-column role="presentation" tables with
     solid background colours as fallbacks (Gmail, Outlook, Apple Mail,
     Yahoo). The only side-by-side blocks are the six feature tiles and
     the two small recommendations, which stay two-up on phones.
   ============================================= */

export const WELCOME_EMAIL_TEMPLATE = `<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta http-equiv="X-UA-Compatible" content="IE=edge">
<meta name="color-scheme" content="light">
<meta name="supported-color-schemes" content="light">
<title>Welcome to the Her Digital Playbook Girl Gang</title>
<!--[if mso]>
<style type="text/css">
  body, table, td, p, a { font-family: Georgia, 'Times New Roman', serif !important; }
</style>
<![endif]-->
<style type="text/css">
  body { margin:0; padding:0; -webkit-text-size-adjust:100%; -ms-text-size-adjust:100%; background-color:#24091F; }
  table { border-collapse:collapse; mso-table-lspace:0pt; mso-table-rspace:0pt; }
  img { border:0; line-height:100%; outline:none; text-decoration:none; -ms-interpolation-mode:bicubic; }
  a { text-decoration:none; }
  @media only screen and (max-width:620px) {
    .shell { width:100% !important; }
    .full { width:100% !important; height:auto !important; }
    .gutter { padding-left:22px !important; padding-right:22px !important; }
    .hello { font-size:28px !important; }
    .tile { padding:18px 16px !important; }
    .tile-title { font-size:19px !important; }
    .tile-body { font-size:13px !important; line-height:1.5 !important; }
    .stack { display:block !important; width:100% !important; }
    .stack-pad { padding:0 0 22px 0 !important; }
    .cover-feature { width:220px !important; max-width:70% !important; height:auto !important; }
    .cover-pick { width:100% !important; max-width:100% !important; height:auto !important; }
    .pick-l { padding:0 8px 0 0 !important; }
    .pick-r { padding:0 0 0 8px !important; }
    .pick-title { font-size:17px !important; }
    .letter { font-size:16px !important; }
  }
</style>
</head>
<body style="margin:0;padding:0;background-color:#24091F;">

  <!-- Preheader (hidden preview text) -->
  <div style="display:none;max-height:0;overflow:hidden;mso-hide:all;font-size:1px;line-height:1px;color:#24091F;">
    {{SUBSCRIBER_NAME}}, you're in. Money moves, career glow-ups and the one guide I'd read first.&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;
  </div>

  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#24091F" style="background-color:#24091F;">
    <tr>
      <td align="center">

        <table role="presentation" class="shell" width="600" cellpadding="0" cellspacing="0" border="0" style="width:600px;max-width:600px;">

          <!-- ============ HERO (poster) ============ -->
          <tr>
            <td bgcolor="#24091F" style="background-color:#24091F;font-size:0;line-height:0;">
              <img class="full" src="https://herdigitalplaybook.com/assets/email/welcome-hero.jpg" width="600" alt="Welcome to the Girl Gang. Her Digital Playbook, your digital big sis on money, careers, business and opportunities." style="display:block;width:600px;max-width:100%;height:auto;">
            </td>
          </tr>

          <!-- ============ GREETING ============ -->
          <tr>
            <td bgcolor="#24091F" class="gutter" align="center" style="background-color:#24091F;padding:6px 48px 52px;">
              <p class="hello" style="margin:0 0 16px;font-family:Georgia,'Times New Roman',serif;font-style:italic;font-size:34px;line-height:1.2;color:#FFF3EC;">Hi {{SUBSCRIBER_NAME}}, you're in.</p>
              <p style="margin:0 auto 30px;max-width:460px;font-family:Georgia,'Times New Roman',serif;font-size:17px;line-height:1.75;color:#EBD3DD;">You've joined women who are building income, careers and options, one practical move at a time. This inbox is where the honest big-sis advice lands. I'm really glad you're here.</p>
              <table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center">
                <tr>
                  <td align="center" bgcolor="#EC5C82" style="background-color:#EC5C82;border-radius:40px;">
                    <a href="https://herdigitalplaybook.com/blog/first-2000-online.html" style="display:inline-block;padding:17px 36px;font-family:Arial,Helvetica,sans-serif;font-size:15px;font-weight:bold;letter-spacing:0.3px;color:#FFFFFF;">Start with the $2,000 guide</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- ============ TICKER ============ -->
          <tr>
            <td bgcolor="#EC5C82" style="background-color:#EC5C82;font-size:0;line-height:0;">
              <img class="full" src="https://herdigitalplaybook.com/assets/email/welcome-ticker.png" width="600" alt="Money moves, career glow-ups, digital skills, business ideas, opportunities." style="display:block;width:600px;max-width:100%;height:auto;">
            </td>
          </tr>

          <!-- ============ INSIDE THE PLAYBOOK ============ -->
          <tr>
            <td bgcolor="#FDE9A8" style="background-color:#FDE9A8;font-size:0;line-height:0;">
              <img class="full" src="https://herdigitalplaybook.com/assets/email/welcome-inside.png" width="600" alt="Inside the Playbook" style="display:block;width:600px;max-width:100%;height:auto;">
            </td>
          </tr>
          <tr>
            <td bgcolor="#FDE9A8" class="gutter" style="background-color:#FDE9A8;padding:8px 30px 44px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td class="tile" width="50%" valign="top" bgcolor="#F6C9D6" style="width:50%;background-color:#F6C9D6;border-radius:18px;padding:24px 22px;">
                    <img src="https://herdigitalplaybook.com/assets/email/welcome-icon-money.png" width="56" height="56" alt="" style="display:block;width:56px;height:56px;margin:0 0 14px;">
                    <p class="tile-title" style="margin:0 0 6px;font-family:Georgia,'Times New Roman',serif;font-style:italic;font-size:22px;line-height:1.2;color:#7A2039;">Money moves</p>
                    <p class="tile-body" style="margin:0;font-family:Georgia,'Times New Roman',serif;font-size:14px;line-height:1.55;color:#4F3A45;">Realistic ways to earn online and grow your income.</p>
                  </td>
                  <td width="12" style="width:12px;font-size:0;line-height:0;">&nbsp;</td>
                  <td class="tile" width="50%" valign="top" bgcolor="#E6E0F5" style="width:50%;background-color:#E6E0F5;border-radius:18px;padding:24px 22px;">
                    <img src="https://herdigitalplaybook.com/assets/email/welcome-icon-career.png" width="56" height="56" alt="" style="display:block;width:56px;height:56px;margin:0 0 14px;">
                    <p class="tile-title" style="margin:0 0 6px;font-family:Georgia,'Times New Roman',serif;font-style:italic;font-size:22px;line-height:1.2;color:#3A1236;">Career glow-ups</p>
                    <p class="tile-body" style="margin:0;font-family:Georgia,'Times New Roman',serif;font-size:14px;line-height:1.55;color:#4F3A45;">CV, LinkedIn, salary negotiation and remote work.</p>
                  </td>
                </tr>
                <tr><td colspan="3" height="12" style="height:12px;font-size:0;line-height:0;">&nbsp;</td></tr>
                <tr>
                  <td class="tile" width="50%" valign="top" bgcolor="#FCD9C2" style="width:50%;background-color:#FCD9C2;border-radius:18px;padding:24px 22px;">
                    <img src="https://herdigitalplaybook.com/assets/email/welcome-icon-skills.png" width="56" height="56" alt="" style="display:block;width:56px;height:56px;margin:0 0 14px;">
                    <p class="tile-title" style="margin:0 0 6px;font-family:Georgia,'Times New Roman',serif;font-style:italic;font-size:22px;line-height:1.2;color:#7A3B1D;">Digital skills</p>
                    <p class="tile-body" style="margin:0;font-family:Georgia,'Times New Roman',serif;font-size:14px;line-height:1.55;color:#4F3A45;">AI, freelancing and virtual assistance that actually pay.</p>
                  </td>
                  <td width="12" style="width:12px;font-size:0;line-height:0;">&nbsp;</td>
                  <td class="tile" width="50%" valign="top" bgcolor="#FFFAF6" style="width:50%;background-color:#FFFAF6;border-radius:18px;padding:24px 22px;">
                    <img src="https://herdigitalplaybook.com/assets/email/welcome-icon-ideas.png" width="56" height="56" alt="" style="display:block;width:56px;height:56px;margin:0 0 14px;">
                    <p class="tile-title" style="margin:0 0 6px;font-family:Georgia,'Times New Roman',serif;font-style:italic;font-size:22px;line-height:1.2;color:#7A2039;">Business ideas</p>
                    <p class="tile-body" style="margin:0;font-family:Georgia,'Times New Roman',serif;font-size:14px;line-height:1.55;color:#4F3A45;">Digital products and personal brands built on what you know.</p>
                  </td>
                </tr>
                <tr><td colspan="3" height="12" style="height:12px;font-size:0;line-height:0;">&nbsp;</td></tr>
                <tr>
                  <td class="tile" width="50%" valign="top" bgcolor="#EC5C82" style="width:50%;background-color:#EC5C82;border-radius:18px;padding:24px 22px;">
                    <img src="https://herdigitalplaybook.com/assets/email/welcome-icon-world.png" width="56" height="56" alt="" style="display:block;width:56px;height:56px;margin:0 0 14px;">
                    <p class="tile-title" style="margin:0 0 6px;font-family:Georgia,'Times New Roman',serif;font-style:italic;font-size:22px;line-height:1.2;color:#FFF3EC;">Opportunities</p>
                    <p class="tile-body" style="margin:0;font-family:Georgia,'Times New Roman',serif;font-size:14px;line-height:1.55;color:#FFE9EE;">Jobs, fellowships, scholarships and grants, wherever you live.</p>
                  </td>
                  <td width="12" style="width:12px;font-size:0;line-height:0;">&nbsp;</td>
                  <td class="tile" width="50%" valign="top" bgcolor="#3A1236" style="width:50%;background-color:#3A1236;border-radius:18px;padding:24px 22px;">
                    <img src="https://herdigitalplaybook.com/assets/email/welcome-icon-tools.png" width="56" height="56" alt="" style="display:block;width:56px;height:56px;margin:0 0 14px;">
                    <p class="tile-title" style="margin:0 0 6px;font-family:Georgia,'Times New Roman',serif;font-style:italic;font-size:22px;line-height:1.2;color:#F6C9D6;">Tools and templates</p>
                    <p class="tile-body" style="margin:0;font-family:Georgia,'Times New Roman',serif;font-size:14px;line-height:1.55;color:#EBD3DD;">Calculators, checklists and prompts you can use today.</p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- ============ STATS ============ -->
          <tr>
            <td bgcolor="#24091F" style="background-color:#24091F;font-size:0;line-height:0;">
              <img class="full" src="https://herdigitalplaybook.com/assets/email/welcome-stats.png" width="600" alt="Already waiting for you, free and ready to use today: 30+ in-depth guides, 6 free tools and calculators, 22 fill-in templates and 124 terms in plain language." style="display:block;width:600px;max-width:100%;height:auto;">
            </td>
          </tr>

          <!-- ============ FIRST $2,000 FEATURE ============ -->
          <tr>
            <td bgcolor="#FDE9A8" style="background-color:#FDE9A8;font-size:0;line-height:0;">
              <img class="full" src="https://herdigitalplaybook.com/assets/email/welcome-first2000.png" width="600" alt="Your first $2,000 starts here." style="display:block;width:600px;max-width:100%;height:auto;">
            </td>
          </tr>
          <tr>
            <td bgcolor="#FDE9A8" class="gutter" style="background-color:#FDE9A8;padding:8px 44px 50px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td class="stack stack-pad" width="200" valign="top" style="width:200px;padding:0 26px 0 0;">
                    <a href="https://herdigitalplaybook.com/blog/first-2000-online.html">
                      <img class="cover-feature" src="https://res.cloudinary.com/s9jk4ddk/image/upload/w_400,q_auto,f_jpg/v1786870402/file_00000000a1e481f4b8afbef41a657059_xowqqd.png" width="200" alt="Cover of the guide: Let's make your first $2,000 online" style="display:block;width:200px;max-width:100%;height:auto;border-radius:12px;background-color:#EC5C82;">
                    </a>
                  </td>
                  <td class="stack" valign="top" style="padding:4px 0 0;">
                    <p style="margin:0 0 10px;font-family:Georgia,'Times New Roman',serif;font-style:italic;font-size:24px;line-height:1.25;color:#7A2039;">Girl, let's make your first $2,000 online</p>
                    <p style="margin:0 0 22px;font-family:Georgia,'Times New Roman',serif;font-size:15px;line-height:1.7;color:#4F3A45;">A calm, step-by-step plan for your first real online income: what to sell, who to sell it to, how to price it and how to get paid safely. It's the guide I'd hand you first.</p>
                    <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                      <tr>
                        <td align="center" bgcolor="#3A1236" style="background-color:#3A1236;border-radius:40px;">
                          <a href="https://herdigitalplaybook.com/blog/first-2000-online.html" style="display:inline-block;padding:14px 28px;font-family:Arial,Helvetica,sans-serif;font-size:14px;font-weight:bold;color:#FFF3EC;">Read the guide</a>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- ============ TWO MORE PICKS ============ -->
          <tr>
            <td bgcolor="#FFFAF6" class="gutter" style="background-color:#FFFAF6;padding:52px 44px 54px;">
              <p style="margin:0 0 24px;text-align:center;font-family:Georgia,'Times New Roman',serif;font-style:italic;font-size:30px;line-height:1.2;color:#3A1236;">And when you want a little more</p>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td class="pick-l" width="50%" valign="top" style="width:50%;padding:0 12px 0 0;">
                    <a href="https://herdigitalplaybook.com/how-to-make-a-living-online-without-showing-your-face">
                      <img class="cover-pick" src="https://res.cloudinary.com/s9jk4ddk/image/upload/w_500,q_auto,f_jpg/v1790669353/file_00000000f12081f485f48daeabb7f720_ytogww.png" width="250" alt="Cover of the guide: How to make a living online without showing your face" style="display:block;width:100%;max-width:250px;height:auto;border-radius:12px;background-color:#E3B85B;">
                    </a>
                    <p class="pick-title" style="margin:14px 0 6px;font-family:Georgia,'Times New Roman',serif;font-style:italic;font-size:20px;line-height:1.3;color:#3A1236;">Earn without showing your face</p>
                    <p style="margin:0 0 12px;font-family:Georgia,'Times New Roman',serif;font-size:14px;line-height:1.6;color:#5C4650;">Faceless income models, compared honestly.</p>
                    <a href="https://herdigitalplaybook.com/how-to-make-a-living-online-without-showing-your-face" style="font-family:Arial,Helvetica,sans-serif;font-size:13px;font-weight:bold;color:#7A2039;border-bottom:2px solid #EC5C82;padding-bottom:2px;">Read the guide</a>
                  </td>
                  <td class="pick-r" width="50%" valign="top" style="width:50%;padding:0 0 0 12px;">
                    <a href="https://herdigitalplaybook.com/tools/freelance-rate-calculator.html">
                      <img class="cover-pick" src="https://res.cloudinary.com/s9jk4ddk/image/upload/w_500,q_auto,f_jpg/v1785067838/file_00000000d74481f491ee4f73866522df_m1irsi.png" width="250" alt="Cover of the free Freelance Rate Calculator" style="display:block;width:100%;max-width:250px;height:auto;border-radius:12px;background-color:#4A2545;">
                    </a>
                    <p class="pick-title" style="margin:14px 0 6px;font-family:Georgia,'Times New Roman',serif;font-style:italic;font-size:20px;line-height:1.3;color:#3A1236;">Price your work with confidence</p>
                    <p style="margin:0 0 12px;font-family:Georgia,'Times New Roman',serif;font-size:14px;line-height:1.6;color:#5C4650;">The free Freelance Rate Calculator.</p>
                    <a href="https://herdigitalplaybook.com/tools/freelance-rate-calculator.html" style="font-family:Arial,Helvetica,sans-serif;font-size:13px;font-weight:bold;color:#7A2039;border-bottom:2px solid #EC5C82;padding-bottom:2px;">Try the tool</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- ============ MONEY PATH QUIZ ============ -->
          <tr>
            <td bgcolor="#E6E0F5" style="background-color:#E6E0F5;font-size:0;line-height:0;">
              <img class="full" src="https://herdigitalplaybook.com/assets/email/welcome-moneypath.png" width="600" alt="A preview of the free Money Path quiz: Question 2 of 9, how many hours a week can you really give this?" style="display:block;width:600px;max-width:100%;height:auto;">
            </td>
          </tr>
          <tr>
            <td bgcolor="#E6E0F5" class="gutter" align="center" style="background-color:#E6E0F5;padding:2px 44px 56px;">
              <p style="margin:0 0 12px;font-family:Georgia,'Times New Roman',serif;font-style:italic;font-size:30px;line-height:1.2;color:#3A1236;">Not sure where to begin?</p>
              <p style="margin:0 auto 26px;max-width:440px;font-family:Georgia,'Times New Roman',serif;font-size:16px;line-height:1.7;color:#4F3A45;">Answer nine quick questions and Money Path compares 14 online income directions against your time, budget and strengths. You get a ranked shortlist and a 30-day plan.</p>
              <table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center">
                <tr>
                  <td align="center" bgcolor="#EC5C82" style="background-color:#EC5C82;border-radius:40px;">
                    <a href="https://herdigitalplaybook.com/pages/money-path.html" style="display:inline-block;padding:16px 34px;font-family:Arial,Helvetica,sans-serif;font-size:15px;font-weight:bold;color:#FFFFFF;">Take the Money Path quiz</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- ============ WHEREVER YOU ARE ============ -->
          <tr>
            <td bgcolor="#EC5C82" style="background-color:#EC5C82;font-size:0;line-height:0;">
              <img class="full" src="https://herdigitalplaybook.com/assets/email/welcome-global.png" width="600" alt="From Lagos to London, Accra to Toronto, Nairobi to New York. Wherever you are, you're welcome here." style="display:block;width:600px;max-width:100%;height:auto;">
            </td>
          </tr>

          <!-- ============ PERSONAL LETTER ============ -->
          <tr>
            <td bgcolor="#FFFAF6" class="gutter" style="background-color:#FFFAF6;padding:56px 48px 10px;">
              <p class="letter" style="margin:0 0 18px;font-family:Georgia,'Times New Roman',serif;font-size:17px;line-height:1.8;color:#3F2B36;">Please don't think you have to become a completely different person to build the life you want.</p>
              <p class="letter" style="margin:0 0 18px;font-family:Georgia,'Times New Roman',serif;font-size:17px;line-height:1.8;color:#3F2B36;">You don't need to hustle around the clock. You don't need to know everything. You don't need to compare your chapter one to someone else's chapter twenty.</p>
              <p class="letter" style="margin:0 0 22px;font-family:Georgia,'Times New Roman',serif;font-size:17px;line-height:1.8;color:#3F2B36;">We're building this on purpose, <em style="color:#7A2039;">one skill, one opportunity, one money move and one brave decision at a time.</em></p>
              <p class="letter" style="margin:0;font-family:Georgia,'Times New Roman',serif;font-size:17px;line-height:1.8;color:#3F2B36;">Welcome to the Girl Gang. We're so glad you're here.</p>
              <img src="https://herdigitalplaybook.com/assets/email/welcome-signature.png" width="240" alt="Princess" style="display:block;width:240px;max-width:70%;height:auto;margin:14px 0 0 -4px;">
              <p style="margin:0;font-family:Georgia,'Times New Roman',serif;font-size:14px;line-height:1.6;color:#7A5A68;">Princess, Her Digital Playbook<br>Your digital big sis on money, careers, business and opportunities.</p>
            </td>
          </tr>

          <!-- ============ P.S. ============ -->
          <tr>
            <td bgcolor="#FFFAF6" class="gutter" style="background-color:#FFFAF6;padding:26px 48px 56px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr><td height="1" bgcolor="#E9D5CC" style="height:1px;line-height:1px;font-size:0;background-color:#E9D5CC;">&nbsp;</td></tr>
              </table>
              <p style="margin:22px 0 0;font-family:Georgia,'Times New Roman',serif;font-size:15px;line-height:1.75;color:#5C4650;"><strong style="color:#3A1236;">P.S.</strong> Save this email. You never know which little idea inside Her Digital Playbook will become your next big money move. And if it landed in Promotions, drag it to Primary (in the Gmail app: tap the three dots, choose Move to, then Primary) so the next one finds you easily.</p>
            </td>
          </tr>

          <!-- ============ FOOTER ============ -->
          <tr>
            <td align="center" bgcolor="#24091F" class="gutter" style="background-color:#24091F;padding:46px 32px 50px;">
              <img src="https://herdigitalplaybook.com/assets/logo-mark.png" width="84" alt="Her Digital Playbook" style="display:block;width:84px;height:auto;margin:0 auto 18px;">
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
