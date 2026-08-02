# MediXpert Default Login Credentials

## Admin Panel
- URL: http://localhost:5173
- Email: admin@medixpert.com
- Password: admin123

## Doctor Panel
- URL: http://localhost:5173 (switch to "Doctor" login)
- Email: doctor1@medixpert.com
- Password: doctor123

Additional doctors:
- doctor2@medixpert.com / doctor123 (Gynecologist)
- doctor3@medixpert.com / doctor123 (Dermatologist)
- doctor4@medixpert.com / doctor123 (Pediatricians)
- doctor5@medixpert.com / doctor123 (Neurologist)
- doctor6@medixpert.com / doctor123 (Gastroenterologist)

## Patient / Frontend
- URL: http://localhost:5174/login
- Email: patient1@medixpert.com
- Password: patient123

Additional patients:
- patient2@medixpert.com / patient123
- patient3@medixpert.com / patient123

## Seed the database
```bash
cd backend
npm run seed
```

## Default seeded data
- 6 doctors (all specialities)
- 3 patients
- 3 staff members
- 6 inventory items
- 1 sample appointment
