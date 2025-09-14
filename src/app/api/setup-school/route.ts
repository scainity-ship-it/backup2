
import { NextResponse } from 'next/server';
import { initializeSchoolInFirestore } from '@/lib/setup-firestore';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';

export async function POST(req: Request) {
  try {
    const { schoolId, schoolName, adminName, adminUsername, adminEmail } = await req.json();

    if (!schoolId || !schoolName || !adminName || !adminUsername || !adminEmail) {
      return NextResponse.json({ error: 'Missing required fields: schoolId, schoolName, adminName, adminUsername, and adminEmail are all required.' }, { status: 400 });
    }

    // Optional: Check if the school document already exists to prevent overwriting
    const schoolRef = doc(db, "Schools", schoolId);
    const schoolDoc = await getDoc(schoolRef);
    if (schoolDoc.exists()) {
        // You might want to decide if you want to allow overwriting or not.
        // For a manual tool, let's proceed but with a warning in the log.
        console.warn(`School with ID ${schoolId} already exists. Proceeding with setup, which may overwrite some data.`);
    }

    await initializeSchoolInFirestore(schoolId, { schoolName, adminName, adminUsername, adminEmail });

    return NextResponse.json({ message: `Successfully set up Firestore structure for school ID: ${schoolId}` }, { status: 200 });

  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
    console.error('Error setting up school:', errorMessage);
    return NextResponse.json({ error: `Failed to set up school. Reason: ${errorMessage}` }, { status: 500 });
  }
}