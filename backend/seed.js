const bcrypt = require('bcryptjs');
const { initDb, run, get } = require('./config/db');

async function seed() {
  await initDb();

  const users = [
    { name: 'Admin User',  email: 'admin@luxestate.com',  password: 'admin123',  role: 'admin' },
    { name: 'John Doe',    email: 'john@luxestate.com',   password: 'user123',   role: 'user'  },
    { name: 'Jane Smith',  email: 'jane@luxestate.com',   password: 'user123',   role: 'user'  },
  ];

  for (const u of users) {
    const existing = get('SELECT id FROM users WHERE email = ?', [u.email]);
    if (existing) {
      console.log(`⚠️  Already exists: ${u.email}`);
      continue;
    }
    const hashed = bcrypt.hashSync(u.password, 10);
    run('INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
      [u.name, u.email, hashed, u.role]);
    console.log(`✅ Created [${u.role}] ${u.email} / ${u.password}`);
  }

  console.log('\n--- Test Login Credentials ---');
  console.log('Admin : admin@luxestate.com  /  admin123');
  console.log('User 1: john@luxestate.com   /  user123');
  console.log('User 2: jane@luxestate.com   /  user123');
  process.exit(0);
}

seed().catch(err => { console.error(err); process.exit(1); });
