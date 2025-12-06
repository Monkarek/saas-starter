interface VerificationEmailProps {
	otp: string;
	expiresInMinutes: number;
}

export const createVerificationEmail = ({ otp, expiresInMinutes }: VerificationEmailProps): string => {
	const otpDigits = otp.split('');

	return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Verify Your E-Mail Address</title>
    <style>
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol';
            margin: 0;
            padding: 0;
            background-color: #f8f9fa;
        }
        .container {
            max-width: 600px;
            margin: 40px auto;
            background-color: #ffffff;
            border-radius: 8px;
            overflow: hidden;
            box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        }
        .header {
            background-color: #0C1C2C;
            padding: 24px;
            text-align: center;
        }
        .header img {
            max-width: 150px;
        }
        .content {
            padding: 32px;
            color: #333;
            line-height: 1.6;
        }
        .content h1 {
            color: #0C1C2C;
            font-size: 24px;
            margin-top: 0;
            margin-bottom: 16px;
        }
        .otp-container {
            display: flex;
            justify-content: center;
            gap: 10px;
            margin: 24px 0;
        }
        .otp-digit {
            border: 1px solid #ced4da;
            border-radius: 4px;
            width: 40px;
            height: 48px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 24px;
            font-weight: bold;
            color: #0C1C2C;
        }
        .button {
            display: inline-block;
            background-color: #30D6C4;
            color: #ffffff;
            padding: 12px 24px;
            border-radius: 4px;
            text-decoration: none;
            font-weight: bold;
            margin-top: 16px;
        }
        .footer {
            padding: 24px;
            font-size: 12px;
            color: #6c757d;
            text-align: center;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="content">
            <h1>Verify Your E-Mail Address</h1>
            <p>Hello,</p>
            <p>Please use the following One Time Password (OTP) to complete your sign up. The code is valid for <strong>${expiresInMinutes} minutes</strong>.</p>
            <div class="otp-container">
                ${otpDigits.map((digit) => `<div class="otp-digit">${digit}</div>`).join('')}
            </div>
        </div>
        <div class="footer">
            <p>&copy; ${new Date().getFullYear()} Acme Inc. All rights reserved.</p>
        </div>
    </div>
</body>
</html>
    `;
};
