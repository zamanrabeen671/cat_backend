var nodemailer = require('nodemailer');

// async..await is not allowed in global scope, must use a wrapper
async function main() {
    // Generate test SMTP service account from ethereal.email
    // Only needed if you don't have a real mail account for testing
    // let testAccount = await nodemailer.createTestAccount();

    // console.log(testAccount)

    let testAccount = {
        user: 'testmail@tekey.in',
        pass: '123456',
        smtp: { host: 'mail.tekey.in', port: 587, secure: false },
        imap: { host: 'mail.tekey.in', port: 993, secure: true },
        pop3: { host: 'mail.tekey.in', port: 995, secure: true },
        web: 'https://mail.tekey.in:2080'
    }
    let testAccount2 = {
        user: 'dgjqtn734bjmqfqz@ethereal.email',
        pass: '4EK7ReF65gkSya53rB',
        smtp: { host: 'smtp.ethereal.email', port: 587, secure: false },
        imap: { host: 'imap.ethereal.email', port: 993, secure: true },
        pop3: { host: 'pop3.ethereal.email', port: 995, secure: true },
        web: 'https://ethereal.email'
    }

    // create reusable transporter object using the default SMTP transport
    let transporter = nodemailer.createTransport({
        host: "mail.tekey.in",
        port: 465,
        requireTLS: true,
        secure: true, // true for 465, false for other ports
        auth: {
            user: testAccount.user, // generated ethereal user
            pass: testAccount.pass, // generated ethereal password
        },
        tls: {
            rejectUnauthorized: false
        }
    });

    // send mail with defined transport object
    let info = await transporter.sendMail({
        from: 'testmail@tekey.in', // sender address
        to: "tiwapam173@fleeebay.com", // list of receivers
        subject: "Hello ✔", // Subject line
        text: "Hello world?", // plain text body
        html: "<b>Hello world?????????</b>", // html body
    });

    console.log("Message sent: %s", info.messageId);
    // Message sent: <b658f8ca-6296-ccf4-8306-87d57a0b4321@example.com>

    // Preview only available when sending through an Ethereal account
    console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));
    // Preview URL: https://ethereal.email/message/WaQKMgKddxQDoou...
}

main().catch(console.error);

/*
var transporter = nodemailer.createTransport({
    host: "mail.tekey.in",
    port: 587,
    secure: true, // true for 465, false for other ports
    auth: {
        user: "testmail@tekey.in", // generated ethereal user
        pass: "123456", // generated ethereal password
    },



    // service: 'gmail',
    // auth: {
    //     user: 'testmail@tekey.in',
    //     pass: 'windchant9'
    // }
});

var mailOptions = {
    from: 'testmail@tekey.in',
    to: 'kishank118@gmail.com',
    subject: 'Sending Email using Node.js',
    text: 'That was easy!'
};

transporter.sendMail(mailOptions, function (error, info) {
    if (error) {
        console.log(error);
    } else {
        console.log('Email sent: ' + info.response);
    }
});
 */

// var _ = require("lodash");
// var moment = require("moment");

// let requirements = [
//     {
//         "businessUnitId": 1,
//         "businessUnit": {
//             "id": 1,
//             "name": "Demo BU"
//         },
//         "reqMonth": "2021-05-31T18:30:00.000Z",
//         "sme": 50
//     },
//     {
//         "businessUnitId": 2,
//         "businessUnit": {
//             "id": 2,
//             "name": "Demo BU 2"
//         },
//         "reqMonth": "2021-06-30T18:30:00.000Z",
//         "sme": 11
//     },
//     {
//         "businessUnitId": 3,
//         "businessUnit": {
//             "id": 3,
//             "name": "test bu"
//         },
//         "reqMonth": "2021-05-31T18:30:00.000Z",
//         "sme": 11
//     }
// ];


// const groupByMonth = _.groupBy(requirements, x => moment(x.reqMonth).format("YYYY-MM-01"));

// console.log("groupByMonth", groupByMonth)

// const groupByMonthAndBu = _.each(groupByMonth, (value, key) => {
//     return {
//         [key]: _.groupBy(value, x => x.businessUnit.name),
//     }
// })


/* const groupByMonth = {
    '2021-06-01': [
        {
            businessUnitId: 1,
            businessUnit: [Object],
            reqMonth: '2021-05-31T18:30:00.000Z',
            sme: 50
        },
        {
            businessUnitId: 3,
            businessUnit: [Object],
            reqMonth: '2021-05-31T18:30:00.000Z',
            sme: 11
        }
    ],
    '2021-07-01': [
        {
            businessUnitId: 2,
            businessUnit: [Object],
            reqMonth: '2021-06-30T18:30:00.000Z',
            sme: 11
        }
    ]
};

console.log("groupByMonthAndBu", groupByMonthAndBu) */