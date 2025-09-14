
/**
 * @fileoverview A service for setting up the initial Firestore database structure for a new school.
 * This file contains a professional-grade, modular seeding process to create a rich,
 * interconnected set of sample data for a new institution upon registration.
 */
import { doc, setDoc, collection, writeBatch, Timestamp, DocumentReference } from "firebase/firestore";
import { db } from "./firebase";

interface SchoolDetails {
    schoolId: string;
    schoolName: string;
    schoolType: string;
    schoolAddress: string;
    contactPhone: string;
    website: string;
    tagline: string;
    adminName: string;
    adminUsername: string;
    adminEmail: string;
    adminPassword?: string;
}

/**
 * Creates the core school document with basic information.
 */
function createCoreSchoolData(batch: ReturnType<typeof writeBatch>, schoolRef: DocumentReference, details: SchoolDetails, now: Timestamp) {
    batch.set(schoolRef, {
        name: details.schoolName,
        type: details.schoolType,
        address: details.schoolAddress,
        contactPhone: details.contactPhone,
        contactEmail: details.adminEmail,
        website: details.website,
        tagline: details.tagline,
        logoUrl: "https://i.ibb.co/60zGKzk8/Main-logo.png",
        createdAt: now,
    });
}

/**
 * Creates a rich set of academic structures (classes, sections, subjects) and populates them with users.
 * Implements a dynamic and sequential ID generation system for all created documents and users.
 */
async function createAcademicStructureAndUsers(batch: ReturnType<typeof writeBatch>, schoolRef: DocumentReference, details: SchoolDetails, now: Timestamp) {
    const usersCollectionRef = collection(schoolRef, "Users");
    let adminCounter = 0;
    let staffCounter = 0;
    let studentCounter = 0;
    let classCounter = 0;
    let sectionCounter = 0;
    let subjectCounter = 0;

    // 1. Create Administrator
    const adminId = `A${(++adminCounter).toString().padStart(3, "0")}`;
    const adminUserRef = doc(usersCollectionRef, adminId);
    batch.set(adminUserRef, {
        customId: adminId,
        name: details.adminName,
        email: details.adminEmail,
        username: details.adminUsername,
        password: details.adminPassword, // This is insecure, for demo purposes only.
        role: "admin",
        status: "Active",
        profileImageUrl: `https://picsum.photos/seed/${details.adminUsername}/100/100`,
        rfidCardId: `ADMIN${adminCounter.toString().padStart(3, "0")}RFID`,
        createdAt: now,
    });

    // 2. Create Sample Staff (Teachers, Librarian, etc.)
    const staffData = [
        { name: "Robert Smith", email: "r.smith@example.com", username: "rsmith", department: "Academics" },
        { name: "Maria Garcia", email: "m.garcia@example.com", username: "mgarcia", department: "Academics" },
        { name: "James Johnson", email: "j.johnson@example.com", username: "jjohnson", department: "Library" },
    ];

    const teacherRefs = staffData.map(staff => {
        const staffId = `T${(++staffCounter).toString().padStart(3, "0")}`;
        const staffRef = doc(usersCollectionRef, staffId);
        batch.set(staffRef, {
            customId: staffId,
            password: "password", // Demo password
            role: "staff",
            status: "Active",
            profileImageUrl: `https://picsum.photos/seed/${staff.username}/100/100`,
            rfidCardId: `TEACH${staffCounter.toString().padStart(3, "0")}RFID`,
            createdAt: now,
            ...staff
        });
        return staffRef;
    });

    // 3. Create Classes and Sections, then assign teachers
    const sampleClasses = ["Grade 1", "Grade 2", "Grade 3", "Grade 4", "Grade 5", "Grade 6", "Grade 7", "Grade 8", "Grade 9", "Grade 10", "Grade 11", "Grade 12"];
    const classSectionRefs: { [key: string]: { classId: string; sectionAId: string; sectionBId: string; } } = {};

    for (const className of sampleClasses) {
        const classId = `CLASS${(++classCounter).toString().padStart(3, "0")}`;
        const classDocRef = doc(schoolRef, "Classes", classId);
        batch.set(classDocRef, { name: className, createdAt: now });

        const sectionAId = `SEC${(++sectionCounter).toString().padStart(3, "0")}`;
        const sectionADocRef = doc(classDocRef, "Sections", sectionAId);
        batch.set(sectionADocRef, { name: "Section A", teacherId: teacherRefs[0].id });
        
        const sectionBId = `SEC${(++sectionCounter).toString().padStart(3, "0")}`;
        const sectionBDocRef = doc(classDocRef, "Sections", sectionBId);
        batch.set(sectionBDocRef, { name: "Section B", teacherId: teacherRefs[1].id });
        
        classSectionRefs[className] = { classId: classDocRef.id, sectionAId: sectionADocRef.id, sectionBId: sectionBDocRef.id };
    }

    // 4. Create Sample Students across different classes
    const studentUsers = [
        { name: "Alice Johnson", class: "Grade 8", email: "alice@example.com", username: "alice" },
        { name: "Bob Williams", class: "Grade 8", email: "bob@example.com", username: "bob" },
        { name: "Charlie Brown", class: "Grade 9", email: "charlie@example.com", username: "charlie" },
        { name: "David Miller", class: "Grade 10", email: "david@example.com", username: "david" },
        { name: "Eve Davis", class: "Grade 10", email: "eve@example.com", username: "eve" },
    ];
    
    const studentDocRefs: DocumentReference[] = [];
    for (const student of studentUsers) {
        const studentId = `S${(++studentCounter).toString().padStart(3, "0")}`;
        const studentRef = doc(usersCollectionRef, studentId);
        batch.set(studentRef, {
            customId: studentId,
            password: "password", // Demo password
            classId: classSectionRefs[student.class]?.sectionAId || "", // Assign to Section A of their grade
            role: "student",
            status: "Active",
            profileImageUrl: `https://picsum.photos/seed/${student.username}/100/100`,
            rfidCardId: `STD${studentCounter.toString().padStart(3, "0")}RFID`,
            createdAt: now,
            ...student
        });
        studentDocRefs.push(studentRef);
    }

    // 5. Create Sample Subjects
    const subjects = [
        { name: "Mathematics", type: "Core" }, { name: "Science", type: "Core" },
        { name: "English", type: "Core" }, { name: "History", type: "Core" },
        { name: "Art", type: "Elective" }, { name: "Physical Education", type: "Core" },
        { name: "Computer Science", type: "Elective" }, { name: "Music", type: "Elective" },
    ];
    for (const subject of subjects) {
        const subjectId = `SUBJ${(++subjectCounter).toString().padStart(3, "0")}`;
        const subjectCode = `${subject.name.substring(0, 4).toUpperCase()}${subjectCounter}`;
        batch.set(doc(schoolRef, "Subjects", subjectId), { code: subjectCode, ...subject });
    }
    
    return studentDocRefs; // Return refs for other functions to use
}

/**
 * Creates sample data for financial modules like fees, invoices, and scholarships.
 */
function createSampleFinancials(batch: ReturnType<typeof writeBatch>, schoolRef: DocumentReference, studentRefs: DocumentReference[], now: Timestamp) {
    let feeStructCounter = 0;
    let invoiceCounter = 0;
    let scholarshipCounter = 0;

    // Fee Structures
    batch.set(doc(schoolRef, "FeeStructures", `FS${(++feeStructCounter).toString().padStart(3, "0")}`), { name: 'Annual Tuition - Grade 8', type: 'Tuition', amount: 5000, dueDate: '2024-09-01' });
    batch.set(doc(schoolRef, "FeeStructures", `FS${(++feeStructCounter).toString().padStart(3, "0")}`), { name: 'Annual Tuition - Grade 9', type: 'Tuition', amount: 5500, dueDate: '2024-09-01' });
    batch.set(doc(schoolRef, "FeeStructures", `FS${(++feeStructCounter).toString().padStart(3, "0")}`), { name: 'Monthly Transport - Route A', type: 'Transport', amount: 100, dueDate: 'Monthly' });
    
    // Invoices - Link to the actual created student documents
    if (studentRefs.length > 0) {
      batch.set(doc(schoolRef, "Invoices", `INV${(++invoiceCounter).toString().padStart(3, "0")}`), { studentId: studentRefs[0].id, amount: 5000, dueDate: '2024-09-01', status: 'Pending', items: ['Annual Tuition - Grade 8'], createdAt: now });
    }
    if (studentRefs.length > 2) {
      batch.set(doc(schoolRef, "Invoices", `INV${(++invoiceCounter).toString().padStart(3, "0")}`), { studentId: studentRefs[2].id, amount: 5500, dueDate: '2024-09-01', status: 'Paid', items: ['Annual Tuition - Grade 9'], createdAt: now });
    }

    // Scholarships
    batch.set(doc(schoolRef, "Scholarships", `SCH${(++scholarshipCounter).toString().padStart(3, "0")}`), { name: 'Merit Scholarship', type: 'Academic', value: '25% Tuition', status: 'Active', assigned: 0, capacity: 10 });
    batch.set(doc(schoolRef, "Scholarships", `SCH${(++scholarshipCounter).toString().padStart(3, "0")}`), { name: 'Sports Grant', type: 'Athletic', value: '$500 Flat', status: 'Active', assigned: 2, capacity: 5 });
}

/**
 * Creates sample data for other key modules like Library and Transport.
 */
function createSampleModulesData(batch: ReturnType<typeof writeBatch>, schoolRef: DocumentReference, studentRefs: DocumentReference[], now: Timestamp) {
    let bookCounter = 0;
    let bookTxnCounter = 0;
    let vehicleCounter = 0;
    let routeCounter = 0;

    // Library
    const book1Id = `BOOK${(++bookCounter).toString().padStart(3, "0")}`;
    batch.set(doc(schoolRef, "Books", book1Id), { title: 'Introduction to Physics', author: 'Dr. John Doe', isbn: '978-1234567890', quantity: 10, available: 9, subject: 'Science' });
    
    const book2Id = `BOOK${(++bookCounter).toString().padStart(3, "0")}`;
    batch.set(doc(schoolRef, "Books", book2Id), { title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', isbn: '978-0743273565', quantity: 5, available: 5, subject: 'English' });
    
    if (studentRefs.length > 0) {
      batch.set(doc(schoolRef, "BookTransactions", `BKTXN${(++bookTxnCounter).toString().padStart(3, "0")}`), { bookId: book1Id, studentId: studentRefs[0].id, type: 'Issued', date: now, status: 'On Time' });
    }

    // Transport
    batch.set(doc(schoolRef, "Vehicles", `VEH${(++vehicleCounter).toString().padStart(3, "0")}`), { id: 'BUS-01', model: 'Tata Marcopolo', lastService: '2024-06-15', nextService: '2024-09-15', status: 'Good', mileage: 12540 });
    batch.set(doc(schoolRef, "Vehicles", `VEH${(++vehicleCounter).toString().padStart(3, "0")}`), { id: 'BUS-02', model: 'Ashok Leyland', lastService: '2024-07-01', nextService: '2024-10-01', status: 'Good', mileage: 8900 });
    batch.set(doc(schoolRef, "Routes", `ROUTE${(++routeCounter).toString().padStart(3, "0")}`), { name: 'Route A', stops: ['Uptown Square', 'Central Park', 'Downtown Station', 'School Campus'] });
    batch.set(doc(schoolRef, "Routes", `ROUTE${(++routeCounter).toString().padStart(3, "0")}`), { name: 'Route B', stops: ['West Suburbs', 'Green Valley', 'River Bridge', 'School Campus'] });

    // Attendance for a specific day
    if (studentRefs.length > 2) {
      const attendanceDate = new Date();
      const dateKey = `${attendanceDate.getFullYear()}-${(attendanceDate.getMonth() + 1).toString().padStart(2, '0')}-${attendanceDate.getDate().toString().padStart(2, '0')}`;
      const attendanceDocRef = doc(collection(schoolRef, "Attendance"), dateKey);
      const attendanceData = {
          [studentRefs[0].id]: "Present",
          [studentRefs[1].id]: "Present",
          [studentRefs[2].id]: "Absent"
      };
      batch.set(attendanceDocRef, attendanceData);
    }
}

/**
 * Initializes all other necessary collections with a placeholder document to ensure they exist.
 */
function initializePlaceholderCollections(batch: ReturnType<typeof writeBatch>, schoolRef: DocumentReference, now: Timestamp) {
    const placeholderCollections = [
        "Visitors", "Timetables", "Assignments", "Exams", "ReportCards",
        "AttendanceScans", "DisciplinaryActions", "Announcements", "GalleryImages", "Transactions",
        "Devices", "AutomationRules", "HealthRecords", "IncidentReports", 
        "LeaveRequests", "PayrollRuns", "AuditTrail"
    ];

    for (const collectionName of placeholderCollections) {
        batch.set(doc(schoolRef, collectionName, "_placeholder"), { placeholder: true, createdAt: now });
    }
}

/**
 * Initializes the entire Firestore structure for a newly registered school with a comprehensive,
 * interconnected, and realistic set of sample data.
 * @param details The details of the school and its first administrator.
 * @returns A promise that resolves when the setup is complete.
 */
export async function initializeSchoolInFirestore(details: SchoolDetails) {
    const batch = writeBatch(db);
    const now = Timestamp.now();
    const schoolRef = doc(db, "Schools", details.schoolId);

    // Execute all setup functions in a modular way
    createCoreSchoolData(batch, schoolRef, details, now);
    const studentRefs = await createAcademicStructureAndUsers(batch, schoolRef, details, now);
    createSampleFinancials(batch, schoolRef, studentRefs, now);
    createSampleModulesData(batch, schoolRef, studentRefs, now);
    initializePlaceholderCollections(batch, schoolRef, now);

    // Commit all batched writes to Firestore as a single atomic operation
    await batch.commit();
}