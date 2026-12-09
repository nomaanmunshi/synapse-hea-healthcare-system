import type { Role, User } from "../types";

// Only the static Pages build uses fixtures; API-backed builds keep real auth.
export const DEMO_MODE = import.meta.env.VITE_GITHUB_PAGES === "true" && !import.meta.env.VITE_API_BASE_URL;
const key = "synapse-demo-role";
const date = (days = 0, hour = 10) => {
  const value = new Date();
  value.setDate(value.getDate() + days);
  value.setHours(hour, 0, 0, 0);
  return value.toISOString();
};
const users: User[] = [
  { id: "patient-1", firstName: "Alex", lastName: "Morgan", email: "patient@demo.example", role: "PATIENT", status: "ACTIVE" },
  { id: "doctor-1", firstName: "Emma", lastName: "Rossi", email: "doctor@demo.example", role: "DOCTOR", status: "ACTIVE" },
  { id: "admin-1", firstName: "Jamie", lastName: "Taylor", email: "admin@demo.example", role: "ADMIN", status: "ACTIVE" },
];
const departments = [
  { id: "dep-1", code: "ORTH", name: "Orthopaedics", description: "Musculoskeletal care and rehabilitation", active: true },
  { id: "dep-2", code: "CARD", name: "Cardiology", description: "Cardiac consultations and follow-up", active: true },
];
const doctors = [
  { id: "doctor-1", name: "Emma Rossi", specialization: "Orthopaedic surgery", departmentId: "dep-1", department: "Orthopaedics", biography: "Fictional demo clinician specialising in spine and musculoskeletal care.", consultationMinutes: 30 },
  { id: "doctor-2", name: "Daniel Weber", specialization: "Cardiology", departmentId: "dep-2", department: "Cardiology", biography: "Fictional demo clinician for cardiac assessments and follow-up.", consultationMinutes: 30 },
];
const patients = [{ id: "patient-1", name: "Alex Morgan", email: users[0].email, bloodGroup: "O+", dateOfBirth: "1998-04-12" }];
const appointments = [
  { id: "appt-1", patientId: "patient-1", patientName: "Alex Morgan", doctorId: "doctor-1", doctorName: "Emma Rossi", department: "Orthopaedics", startAt: date(1), endAt: date(1, 11), status: "CONFIRMED", reason: "Follow-up consultation — fictional sample" },
  { id: "appt-2", patientId: "patient-1", patientName: "Alex Morgan", doctorId: "doctor-1", doctorName: "Emma Rossi", department: "Orthopaedics", startAt: date(-7), endAt: date(-7, 11), status: "COMPLETED", reason: "Initial assessment — fictional sample" },
];
const records = [{ id: "record-1", patientId: "patient-1", patientName: "Alex Morgan", doctorId: "doctor-1", doctorName: "Emma Rossi", diagnosis: "Routine musculoskeletal assessment (sample)", treatment: "Example follow-up plan for interface demonstration only.", prescription: "See sample prescription.", recordedAt: date(-7) }];
const prescriptions = [{ id: "rx-1", prescriptionNumber: "DEMO-RX-001", patientId: "patient-1", patientName: "Alex Morgan", doctorId: "doctor-1", doctorName: "Emma Rossi", status: "ISSUED", createdAt: date(-7), issuedAt: date(-7), items: [{ id: "rx-item-1", medicationName: "Example medication — not a real prescription", dosage: "Sample dosage", frequency: "As directed (illustration)", durationDays: 7, instructions: "Fictional fixture; not medical advice." }] }];
const invoices = [{ id: "inv-1", invoiceNumber: "DEMO-INV-001", patientId: "patient-1", patientName: "Alex Morgan", status: "ISSUED", subtotal: 100, taxAmount: 22, discountAmount: 0, totalAmount: 122, currency: "EUR", createdAt: date(-7), dueDate: date(14), items: [{ id: "inv-item-1", description: "Sample consultation", quantity: 1, unitPrice: 100, lineTotal: 100 }] }];
const documents = [{ id: "doc-1", patientId: "patient-1", patientName: "Alex Morgan", uploadedById: "doctor-1", uploadedByName: "Emma Rossi", category: "LAB_REPORT", originalName: "sample-lab-report.txt", contentType: "text/plain", sizeBytes: 128, notes: "Fictional sample document for the interface walkthrough.", createdAt: date(-6) }];
const notifications = [{ id: "note-1", title: "Appointment confirmed", message: "Your sample follow-up consultation is scheduled for tomorrow.", type: "APPOINTMENT", createdAt: date(), readAt: "" }];
const audits = [{ id: "audit-1", action: "APPOINTMENT_CONFIRMED", entityType: "Appointment", entityId: "appt-1", details: "Fictional audit entry for the demo", createdAt: date() }];
const summary = { patients: patients.length, doctors: doctors.length, appointments: appointments.length, invoices: invoices.length };
const page = <T,>(items: T[]) => ({ items, page: 0, size: items.length, totalElements: items.length, totalPages: 1, last: true });

export async function demoApi<T>(path: string, options: RequestInit = {}): Promise<T> {
  const url = new URL(path, "https://demo.invalid");
  const route = url.pathname;
  const method = options.method ?? "GET";
  let result: unknown;
  if (route === "/auth/login") {
    const body = JSON.parse(String(options.body));
    const user = users.find((item) => item.email === body.email);
    if (!user) throw new Error("Use one of the demo workspace buttons.");
    sessionStorage.setItem(key, user.role);
    result = { user, accessToken: "static-demo", accessTokenExpiresAt: date(1) };
  } else if (route === "/auth/logout") {
    sessionStorage.removeItem(key);
  } else if (route === "/auth/refresh") {
    const role = sessionStorage.getItem(key) as Role | null;
    const user = users.find((item) => item.role === role);
    if (!user) throw new Error("Choose a demo workspace.");
    result = { user, accessToken: "static-demo", accessTokenExpiresAt: date(1) };
  } else if (route.startsWith("/notifications/") && method === "PATCH") {
    const item = notifications.find((item) => route === `/notifications/${item.id}/read`);
    if (item) item.readAt = date();
  } else if (method !== "GET") {
    throw new Error("This is a read-only demo. Changes require the hosted backend.");
  } else if (route === "/dashboard") {
    const role = sessionStorage.getItem(key);
    result = role === "ADMIN" ? summary : role === "DOCTOR" ? { appointments: appointments.length, patients: patients.length, prescriptions: prescriptions.length } : { appointments: appointments.length, medicalRecords: records.length, prescriptions: prescriptions.length, invoices: invoices.length };
  } else if (route === "/admin/reports/summary") result = summary;
  else if (route === "/admin/users") result = page(users);
  else if (route === "/admin/audit-logs") result = page(audits);
  else if (route === "/departments") result = departments;
  else if (route === "/patients") result = page(patients);
  else if (route === "/doctors") {
    const q = (url.searchParams.get("query") ?? "").toLowerCase();
    result = page(doctors.filter((item) => JSON.stringify(item).toLowerCase().includes(q)));
  } else if (route === "/doctors/me/availability") result = [{ id: "slot-1", startAt: date(1, 9), endAt: date(1, 17), active: true }];
  else if (route === "/appointments") result = page(appointments);
  else if (route === "/medical-records") result = page(records);
  else if (route === "/prescriptions") result = page(prescriptions);
  else if (route === "/invoices") result = page(invoices);
  else if (route === "/documents") result = page(documents);
  else if (route === "/notifications") result = notifications;
  else if (route === "/profile/me") {
    const user = users.find((item) => item.role === sessionStorage.getItem(key)) ?? users[0];
    result = { ...user, patient: user.role === "PATIENT" ? { dateOfBirth: "1998-04-12", bloodGroup: "O+", address: "Sample address" } : undefined };
  } else if (route === "/search") {
    const q = (url.searchParams.get("q") ?? "").toLowerCase();
    const matches = (item: unknown) => JSON.stringify(item).toLowerCase().includes(q);
    result = { doctors: doctors.filter(matches), departments: departments.filter(matches), patients: sessionStorage.getItem(key) === "PATIENT" ? [] : patients.filter(matches) };
  } else throw new Error(`This feature requires the hosted backend: ${route}`);
  return structuredClone(result) as T;
}
