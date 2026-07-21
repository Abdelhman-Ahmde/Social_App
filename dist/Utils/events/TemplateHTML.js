"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.template = void 0;
const template = (code, firstName, subject) => `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Confirm Email</title>

    <style>
        *{
            margin:0;
            padding:0;
            box-sizing:border-box;
        }

        body{
            font-family:Arial, Helvetica, sans-serif;
            background:#f4f4f4;
            padding:40px 0;
        }

        .email-container{
            max-width:600px;
            margin:auto;
            background:#fff;
            border-radius:10px;
            overflow:hidden;
            box-shadow:0 5px 15px rgba(0,0,0,.1);
        }

        .header{
            background:#007BFF;
            color:#fff;
            text-align:center;
            padding:30px;
        }

        .header h1{
            font-size:28px;
        }

        .content{
            padding:40px;
        }

        .content h2{
            color:#333;
            margin-bottom:20px;
        }

        .content p{
            color:#666;
            line-height:1.8;
            margin-bottom:15px;
        }

        .otp{
            text-align:center;
            font-size:34px;
            font-weight:bold;
            letter-spacing:8px;
            color:#007BFF;
            margin:30px 0;
        }

        .btn{
            display:inline-block;
            background:#007BFF;
            color:white;
            text-decoration:none;
            padding:15px 35px;
            border-radius:6px;
            margin-top:20px;
        }

        .footer{
            background:#f8f8f8;
            padding:20px;
            text-align:center;
            color:#888;
            font-size:13px;
        }
    </style>

</head>

<body>

<div class="email-container">

    <div class="header">
        <h1>${subject}</h1>
    </div>

    <div class="content">

        <h2>Hello ${firstName} 👋</h2>

        <p>
            Thank you for creating your account.
        </p>

        <p>
            Use the verification code below to activate your account.
        </p>

        <div class="otp">
            ${code}
        </div>

        <p>
            This code will expire in <strong>10 minutes</strong>.
        </p>

        <p>
            If you didn't request this email, simply ignore it.
        </p>

    </div>

    <div class="footer">
        © 2026 Sara7a App. All rights reserved.
    </div>

</div>

</body>
</html>
`;
exports.template = template;
