import "dotenv/config";
import bcrypt from "bcrypt";
import mongoose from "mongoose";
import doctorModel from "../models/doctorModel.js";
import userModel from "../models/userModel.js";
import staffModel from "../models/staffModel.js";
import inventoryModel from "../models/inventoryModel.js";
import appointmentModel from "../models/appointmentModel.js";

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/medixpert";

const DOCTOR_IMAGE = "https://i.pravatar.cc/300?img=12";

const hashPassword = async (password) => {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(password, salt);
};

const doctors = [
  {
    name: "Dr. Richard James",
    email: "doctor1@medixpert.com",
    password: "doctor123",
    speciality: "General physician",
    degree: "MBBS",
    experience: "8 Years",
    about: "Experienced general physician focused on preventive care and chronic disease management.",
    fees: 500,
    address: { line1: "MediXpert Clinic, Block A", line2: "Health Street, New Delhi" },
  },
  {
    name: "Dr. Emily Larson",
    email: "doctor2@medixpert.com",
    password: "doctor123",
    speciality: "Gynecologist",
    degree: "MBBS, MD",
    experience: "10 Years",
    about: "Specialist in women's health, prenatal care, and reproductive medicine.",
    fees: 700,
    address: { line1: "MediXpert Women's Wing", line2: "Care Avenue, New Delhi" },
  },
  {
    name: "Dr. Sarah Patel",
    email: "doctor3@medixpert.com",
    password: "doctor123",
    speciality: "Dermatologist",
    degree: "MBBS, MD (Dermatology)",
    experience: "6 Years",
    about: "Expert in skin care, allergies, and cosmetic dermatology treatments.",
    fees: 600,
    address: { line1: "MediXpert Skin Center", line2: "Wellness Road, New Delhi" },
  },
  {
    name: "Dr. Christopher Lee",
    email: "doctor4@medixpert.com",
    password: "doctor123",
    speciality: "Pediatricians",
    degree: "MBBS, DCH",
    experience: "7 Years",
    about: "Dedicated pediatrician providing compassionate care for infants and children.",
    fees: 550,
    address: { line1: "MediXpert Child Care Unit", line2: "Hope Lane, New Delhi" },
  },
  {
    name: "Dr. Jennifer Garcia",
    email: "doctor5@medixpert.com",
    password: "doctor123",
    speciality: "Neurologist",
    degree: "MBBS, DM (Neurology)",
    experience: "12 Years",
    about: "Neurology specialist treating headaches, epilepsy, and nerve disorders.",
    fees: 900,
    address: { line1: "MediXpert Neuro Center", line2: "Brain Care Blvd, New Delhi" },
  },
  {
    name: "Dr. Zoe Kelly",
    email: "doctor6@medixpert.com",
    password: "doctor123",
    speciality: "Gastroenterologist",
    degree: "MBBS, MD",
    experience: "9 Years",
    about: "Gastroenterologist specializing in digestive health and liver care.",
    fees: 800,
    address: { line1: "MediXpert Digestive Care", line2: "Medical Plaza, New Delhi" },
  },
];

const patients = [
  {
    name: "John Smith",
    email: "patient1@medixpert.com",
    password: "patient123",
    phone: "9876543210",
    gender: "Male",
    dob: "15-03-1990",
    address: { line1: "221 Baker Street", line2: "New Delhi" },
  },
  {
    name: "Jane Doe",
    email: "patient2@medixpert.com",
    password: "patient123",
    phone: "9876543211",
    gender: "Female",
    dob: "22-07-1988",
    address: { line1: "14 Green Park", line2: "New Delhi" },
  },
  {
    name: "Michael Brown",
    email: "patient3@medixpert.com",
    password: "patient123",
    phone: "9876543212",
    gender: "Male",
    dob: "05-11-1995",
    address: { line1: "88 Lake View Apartments", line2: "New Delhi" },
  },
];

const staffMembers = [
  {
    name: "Alice Johnson",
    email: "staff1@medixpert.com",
    phone: "9123456780",
    role: "Nurse",
    department: "General Ward",
    employeeId: "MX-EMP-001",
    dateOfJoining: new Date("2022-01-15"),
    qualification: "BSc Nursing",
    experience: 5,
    salary: 45000,
    address: { line1: "Staff Quarters A", city: "New Delhi", state: "Delhi", zipCode: "110001" },
    emergencyContact: { name: "Robert Johnson", phone: "9123456781", relationship: "Spouse" },
  },
  {
    name: "David Wilson",
    email: "staff2@medixpert.com",
    phone: "9123456782",
    role: "Technician",
    department: "Laboratory",
    employeeId: "MX-EMP-002",
    dateOfJoining: new Date("2021-06-10"),
    qualification: "DMLT",
    experience: 4,
    salary: 38000,
    address: { line1: "Staff Quarters B", city: "New Delhi", state: "Delhi", zipCode: "110002" },
    emergencyContact: { name: "Mary Wilson", phone: "9123456783", relationship: "Spouse" },
  },
  {
    name: "Priya Sharma",
    email: "staff3@medixpert.com",
    phone: "9123456784",
    role: "Administrator",
    department: "Front Office",
    employeeId: "MX-EMP-003",
    dateOfJoining: new Date("2020-03-20"),
    qualification: "MBA (Hospital Administration)",
    experience: 6,
    salary: 52000,
    address: { line1: "MediXpert Admin Block", city: "New Delhi", state: "Delhi", zipCode: "110003" },
    emergencyContact: { name: "Rahul Sharma", phone: "9123456785", relationship: "Brother" },
  },
];

const inventoryItems = [
  {
    itemName: "Paracetamol 500mg",
    itemCode: "MED-PAR-500",
    category: "Medicines",
    description: "Pain reliever and fever reducer",
    manufacturer: "MediPharm",
    batchNumber: "BATCH-PAR-001",
    expiryDate: new Date("2027-12-31"),
    unitPrice: 2.5,
    quantity: 500,
    reorderLevel: 100,
    maxStockLevel: 1000,
    unit: "Tablets",
    supplier: { name: "HealthSupply Co.", contact: "1800-111-222", email: "supply@healthsupply.com" },
    location: { section: "Pharmacy", shelf: "A1", row: "1" },
  },
  {
    itemName: "Surgical Gloves",
    itemCode: "CON-GLOVE-001",
    category: "Consumables",
    description: "Sterile latex surgical gloves",
    manufacturer: "SafeHands",
    batchNumber: "BATCH-GLV-001",
    expiryDate: new Date("2026-12-31"),
    unitPrice: 15,
    quantity: 200,
    reorderLevel: 50,
    maxStockLevel: 500,
    unit: "Boxes",
    supplier: { name: "MedEquip Ltd.", contact: "1800-333-444", email: "orders@medequip.com" },
    location: { section: "Store Room", shelf: "B2", row: "3" },
  },
  {
    itemName: "Blood Pressure Monitor",
    itemCode: "EQP-BP-001",
    category: "Medical Equipment",
    description: "Digital automatic blood pressure monitor",
    manufacturer: "CareTech",
    unitPrice: 3500,
    quantity: 25,
    reorderLevel: 5,
    maxStockLevel: 40,
    unit: "Pieces",
    supplier: { name: "CareTech India", contact: "1800-555-666", email: "sales@caretech.in" },
    location: { section: "Equipment Room", shelf: "C1", row: "1" },
  },
  {
    itemName: "IV Saline 500ml",
    itemCode: "MED-SAL-500",
    category: "Medicines",
    description: "Normal saline solution for IV use",
    manufacturer: "AquaMed",
    batchNumber: "BATCH-SAL-001",
    expiryDate: new Date("2026-06-30"),
    unitPrice: 45,
    quantity: 150,
    reorderLevel: 30,
    maxStockLevel: 300,
    unit: "Bottles",
    supplier: { name: "HealthSupply Co.", contact: "1800-111-222", email: "supply@healthsupply.com" },
    location: { section: "Pharmacy", shelf: "A2", row: "2" },
  },
  {
    itemName: "Surgical Scissors",
    itemCode: "SUR-SCI-001",
    category: "Surgical Instruments",
    description: "Stainless steel surgical scissors",
    manufacturer: "PrecisionSurg",
    unitPrice: 850,
    quantity: 40,
    reorderLevel: 10,
    maxStockLevel: 60,
    unit: "Pieces",
    supplier: { name: "Surgical Tools Inc.", contact: "1800-777-888", email: "tools@surgical.com" },
    location: { section: "OT Store", shelf: "D1", row: "1" },
  },
  {
    itemName: "Amoxicillin 250mg",
    itemCode: "MED-AMX-250",
    category: "Medicines",
    description: "Antibiotic capsules",
    manufacturer: "MediPharm",
    batchNumber: "BATCH-AMX-001",
    expiryDate: new Date("2027-03-31"),
    unitPrice: 8,
    quantity: 80,
    reorderLevel: 20,
    maxStockLevel: 200,
    unit: "Capsules",
    supplier: { name: "HealthSupply Co.", contact: "1800-111-222", email: "supply@healthsupply.com" },
    location: { section: "Pharmacy", shelf: "A3", row: "1" },
  },
];

const seedDoctors = async () => {
  for (const doctor of doctors) {
    const hashedPassword = await hashPassword(doctor.password);
    await doctorModel.findOneAndUpdate(
      { email: doctor.email },
      {
        ...doctor,
        password: hashedPassword,
        image: DOCTOR_IMAGE,
        available: true,
        slots_booked: {},
        date: Date.now(),
      },
      { upsert: true, new: true }
    );
  }
  console.log(`✅ Seeded ${doctors.length} doctors`);
};

const seedPatients = async () => {
  for (const patient of patients) {
    const hashedPassword = await hashPassword(patient.password);
    await userModel.findOneAndUpdate(
      { email: patient.email },
      { ...patient, password: hashedPassword },
      { upsert: true, new: true }
    );
  }
  console.log(`✅ Seeded ${patients.length} patients`);
};

const seedStaff = async () => {
  for (const member of staffMembers) {
    await staffModel.findOneAndUpdate(
      { email: member.email },
      member,
      { upsert: true, new: true }
    );
  }
  console.log(`✅ Seeded ${staffMembers.length} staff members`);
};

const seedInventory = async () => {
  for (const item of inventoryItems) {
    await inventoryModel.findOneAndUpdate(
      { itemCode: item.itemCode },
      item,
      { upsert: true, new: true }
    );
  }
  console.log(`✅ Seeded ${inventoryItems.length} inventory items`);
};

const seedAppointments = async () => {
  const existing = await appointmentModel.countDocuments();
  if (existing > 0) {
    console.log("ℹ️ Appointments already exist, skipping sample appointments");
    return;
  }

  const doctor = await doctorModel.findOne({ email: "doctor1@medixpert.com" });
  const patient = await userModel.findOne({ email: "patient1@medixpert.com" });

  if (!doctor || !patient) {
    console.log("⚠️ Could not create sample appointments (missing doctor or patient)");
    return;
  }

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const slotDate = `${tomorrow.getDate()}_${tomorrow.getMonth() + 1}_${tomorrow.getFullYear()}`;

  await appointmentModel.create({
    userId: patient._id.toString(),
    docId: doctor._id.toString(),
    slotDate,
    slotTime: "10:30 AM",
    userData: {
      name: patient.name,
      email: patient.email,
      phone: patient.phone,
      address: patient.address,
    },
    docData: {
      name: doctor.name,
      speciality: doctor.speciality,
      image: doctor.image,
    },
    amount: doctor.fees,
    date: Date.now(),
    payment: true,
    isCompleted: false,
    cancelled: false,
  });

  console.log("✅ Seeded 1 sample appointment");
};

const printCredentials = () => {
  console.log("\n========================================");
  console.log("   MediXpert Default Login Credentials");
  console.log("========================================");
  console.log("\nADMIN PANEL (http://localhost:5173)");
  console.log(`  Email   : ${process.env.ADMIN_EMAIL || "admin@medixpert.com"}`);
  console.log(`  Password: ${process.env.ADMIN_PASSWORD || "admin123"}`);
  console.log("\nDOCTOR PANEL (Admin login page -> Doctor mode)");
  console.log("  Email   : doctor1@medixpert.com");
  console.log("  Password: doctor123");
  console.log("  (Also: doctor2@medixpert.com ... doctor6@medixpert.com)");
  console.log("\nPATIENT / FRONTEND (http://localhost:5174/login)");
  console.log("  Email   : patient1@medixpert.com");
  console.log("  Password: patient123");
  console.log("  (Also: patient2@medixpert.com, patient3@medixpert.com)");
  console.log("\n========================================\n");
};

const seedDatabase = async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log("🔄 Connected to MongoDB for seeding...\n");

    await seedDoctors();
    await seedPatients();
    await seedStaff();
    await seedInventory();
    await seedAppointments();

    printCredentials();
    console.log("🎉 Database seeding completed successfully!");
  } catch (error) {
    console.error("❌ Seeding failed:", error.message);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
  }
};

seedDatabase();
