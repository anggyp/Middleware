const bcrypt = require('bcryptjs');

module.exports = [{
        id: '1',
        email: 'admin@mail.com',
        password: bcrypt.hashSync('admin123', 10),
        role: 'admin'
    },
    {
        id: '2',
        email: 'member@mail.com',
        password: bcrypt.hashSync('member123', 10),
        role: 'member'
    }
];