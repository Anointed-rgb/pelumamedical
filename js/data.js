// Peluma Medical Center - Data Store
const DOCTORS_DATA = [
    { id: 'doc-1', name: 'Dr. Amara Ochieng', specialty: 'Internal Medicine', deptKey: 'outpatient', qualification: 'MBChB, MMed (Internal Med)', experience: '14 Years', availability: 'Mon–Fri, 8:00 AM – 4:00 PM' },
    { id: 'doc-2', name: 'Dr. David Kamau', specialty: 'Cardiology', deptKey: 'cardiology', qualification: 'MBChB, MD, FACC', experience: '18 Years', availability: 'Mon, Wed, Fri, 9:00 AM – 3:00 PM' },
    { id: 'doc-3', name: 'Dr. Grace Wanjiku', specialty: 'Obstetrics & Gynecology', deptKey: 'maternity', qualification: 'MBChB, MMed (Obs/Gyn)', experience: '12 Years', availability: 'Mon–Sat, 8:00 AM – 5:00 PM' },
    { id: 'doc-4', name: 'Dr. Samuel Kiprop', specialty: 'General & Orthopedic Surgery', deptKey: 'surgical', qualification: 'MBChB, MMed (Surgery), FCS', experience: '16 Years', availability: 'Tue–Sat, 8:30 AM – 4:30 PM' },
    { id: 'doc-5', name: 'Dr. Faith Mutua', specialty: 'Pediatrics & Child Health', deptKey: 'maternity', qualification: 'MBChB, MMed (Pediatrics)', experience: '10 Years', availability: 'Mon–Fri, 8:00 AM – 5:00 PM' },
    { id: 'doc-6', name: 'Dr. Hassan Mohamed', specialty: 'Emergency Medicine', deptKey: 'emergency', qualification: 'MBChB, Dip. Emergency Med', experience: '11 Years', availability: '24/7 Shift Rotation' },
    { id: 'doc-7', name: 'Dr. Linda Achieng', specialty: 'Dental Surgery', deptKey: 'dental', qualification: 'BDS (UoN), MDS', experience: '9 Years', availability: 'Mon–Sat, 8:30 AM – 5:00 PM' },
    { id: 'doc-8', name: 'Dr. Peter Mwangi', specialty: 'Radiology & Imaging', deptKey: 'radiology', qualification: 'MBChB, MMed (Radiology)', experience: '15 Years', availability: 'Mon–Fri, 7:30 AM – 5:00 PM' },
    { id: 'doc-9', name: 'Dr. Sylvia Njeri', specialty: 'Physiotherapy Lead', deptKey: 'physiotherapy', qualification: 'BSc Physiotherapy, MSc Rehab', experience: '11 Years', availability: 'Mon–Sat, 8:00 AM – 5:00 PM' },
    { id: 'doc-10', name: 'Dr. Brian Omondi', specialty: 'Ophthalmology (Eye Care)', deptKey: 'ophthalmology', qualification: 'MBChB, MMed (Ophth)', experience: '13 Years', availability: 'Mon, Tue, Thu, 9:00 AM – 4:00 PM' },
    { id: 'doc-11', name: 'Dr. Zainab Ali', specialty: 'Dermatology', deptKey: 'dermatology', qualification: 'MBChB, MMed (Derm)', experience: '8 Years', availability: 'Tue–Fri, 10:00 AM – 4:00 PM' },
    { id: 'doc-12', name: 'Dr. Joseph Njoroge', specialty: 'Psychiatry & Mental Health', deptKey: 'psychiatry', qualification: 'MBChB, MMed (Psychiatry)', experience: '14 Years', availability: 'Mon–Fri, 9:00 AM – 4:30 PM' }
];

const INSURANCE_PARTNERS = [
    { name: 'SHA / NHIF', img: 'images/insurance-sha-nhif.jpg' },
    { name: 'AAR Insurance', img: 'images/insurance-aar.jpg' },
    { name: 'Jubilee Health', img: 'images/insurance-jubilee.jpg' },
    { name: 'Britam Medical', img: 'images/insurance-britam.jpg' },
    { name: 'CIC Insurance', img: 'images/insurance-cic.jpg' },
    { name: 'APA Health', img: 'images/insurance-apa.jpg' },
    { name: 'Madison Insurance', img: 'images/insurance-madison.jpg' },
    { name: 'Old Mutual / UAP', img: 'images/insurance-old-mutual.jpg' },
    { name: 'Resolution Insurance', img: 'images/insurance-resolution.jpg' },
    { name: 'GA Insurance', img: 'images/insurance-ga.jpg' },
    { name: 'Heritage Insurance', img: 'images/insurance-heritage.jpg' },
    { name: 'Pacis Insurance', img: 'images/insurance-pacis.jpg' },
    { name: 'First Assurance', img: 'images/insurance-first-assurance.jpg' },
    { name: 'MUA Insurance', img: 'images/insurance-mua.jpg' },
    { name: 'Sanlam Allianz', img: 'images/insurance-sanlam.jpg' },
    { name: 'Takaful Insurance', img: 'images/insurance-takaful.jpg' },
    { name: 'Trident Insurance', img: 'images/insurance-trident.jpg' },
    { name: 'Cigna Global', img: 'images/insurance-cigna.jpg' },
    { name: 'Bupa International', img: 'images/insurance-bupa.jpg' },
    { name: 'Aetna International', img: 'images/insurance-aetna.jpg' }
];

const SERVICES_DATA = {
    outpatient: {
        category: 'Clinical Services',
        title: 'Outpatient Services',
        subtitle: 'Comprehensive consultations, diagnostics, and follow-up care without hospital admission.',
        icon: 'stethoscope',
        image: 'images/medics/outpatient.jpeg',
        overview: 'Our Outpatient Department (OPD) provides accessible, timely medical care for adults and children. Whether you need a routine check-up, treatment for a common illness, or ongoing management of a chronic condition, our team ensures seamless coordination with our laboratory, imaging, and pharmacy units.',
        offerings: ['General medical consultations', 'Doctor and specialist consultations', 'Diagnosis and treatment of common illnesses', 'Follow-up appointments', 'Chronic disease management (hypertension, diabetes, asthma)', 'Minor medical procedures', 'Comprehensive health screening'],
        conditions: ['Respiratory infections & flu', 'Hypertension & Diabetes', 'Allergies & Asthma', 'Digestive complaints', 'Minor wounds & infections', 'Headaches & migraines'],
        hours: 'Monday – Saturday: 7:00 AM – 7:00 PM | Sundays & Holidays: 9:00 AM – 4:00 PM',
        docKeys: ['outpatient', 'cardiology', 'maternity']
    },
    inpatient: {
        category: 'Clinical Services',
        title: 'Inpatient Services',
        subtitle: 'Round-the-clock nursing care, comfortable wards, and continuous patient monitoring.',
        icon: 'bed-double',
        image: 'images/heros/inp.jpeg',
        overview: 'When your recovery requires an overnight or extended stay, our Inpatient Department offers calm, modern rooms supported by 24/7 registered nurses, resident doctors, and visiting consultants.',
        offerings: ['General medical admissions', 'Surgical admissions', 'Private and general wards', 'Continuous patient monitoring', '24-hour nursing care', 'Postoperative care', 'Recovery and rehabilitation'],
        conditions: ['Post-surgical recovery', 'Acute infections & pneumonia', 'Cardiac monitoring', 'Severe dehydration', 'Trauma observation', 'Chronic illness stabilization'],
        hours: '24 Hours a Day, 7 Days a Week | Visiting: 12:30 PM – 2:00 PM & 4:30 PM – 6:30 PM',
        docKeys: ['outpatient', 'surgical', 'emergency']
    },
    emergency: {
        category: 'Clinical Services',
        title: 'Emergency & Accident Care',
        subtitle: '24/7 rapid-response trauma care, ambulance dispatch, and critical stabilization.',
        icon: 'ambulance',
        image: 'images/medics/emergency.jpg',
        overview: 'Every second counts in an emergency. Our Accident & Emergency (A&E) center operates 24/7 with dedicated resuscitation bays, trauma specialists, emergency imaging, and advanced life support ambulances.',
        offerings: ['24-hour emergency care', 'Accident management', 'First aid and stabilization', 'Trauma care', 'Emergency medical assessment', 'Ambulance services', 'Critical patient management'],
        conditions: ['Road traffic & workplace accidents', 'Chest pain & stroke symptoms', 'Severe breathing difficulty', 'Burns, fractures & bleeding', 'Acute allergic reactions', 'Pediatric emergencies'],
        hours: 'Open 24 Hours / 7 Days a Week | Direct ER Hotline: +254 700 911 911',
        docKeys: ['emergency', 'surgical', 'outpatient']
    },
    maternity: {
        category: 'Mother & Child Health',
        title: 'Maternal and Child Health',
        subtitle: 'Compassionate care for mothers, newborns, and growing children at every milestone.',
        icon: 'baby',
        image: 'images/heros/merternity.jpeg',
        overview: 'Our Mother & Child Health wing is designed to provide a safe, warm, and reassuring environment from pregnancy through delivery and childhood.',
        offerings: ['Antenatal care', 'Postnatal care', 'Labour and delivery suites', 'Caesarean section', 'Family planning', 'Child immunization', 'Growth monitoring', 'Pediatric consultations', 'Newborn care'],
        conditions: ['Routine & high-risk pregnancy', 'Postpartum recovery', 'Neonatal jaundice & newborn care', 'Childhood infections & fevers', 'Developmental & growth checks'],
        hours: 'Maternity & Labour Ward: 24/7 | MCH & Immunization: Mon–Sat, 8:00 AM – 4:30 PM',
        docKeys: ['maternity']
    },
    antenatal: { aliasOf: 'maternity', title: 'Antenatal & Postnatal Care', subtitle: 'Dedicated pregnancy monitoring, birth preparedness, and postpartum maternal support.' },
    'family-planning': { aliasOf: 'maternity', title: 'Family Planning Clinic', subtitle: 'Confidential reproductive health counselling and safe contraceptive options.' },
    'child-welfare': { aliasOf: 'maternity', title: 'Child Welfare Clinic', subtitle: 'Comprehensive pediatric consultations, growth monitoring, and wellness checks.' },
    immunization: { aliasOf: 'maternity', title: 'Immunization Services', subtitle: 'Routine childhood vaccinations (KEPI) and adult/travel immunizations.' },
    laboratory: {
        category: 'Diagnostic Services',
        title: 'Laboratory Services',
        subtitle: 'Accurate, rapid clinical pathology and microbiology testing for confident diagnosis.',
        icon: 'flask-conical',
        image: 'images/hero-2.jpg',
        overview: 'Our accredited diagnostic laboratory uses automated analyzers and strict quality control protocols to deliver fast, reliable test results.',
        offerings: ['Blood tests', 'Urine tests', 'Stool examinations', 'Blood sugar testing', 'Full blood count (FBC)', 'Malaria testing', 'HIV testing and counselling', 'Kidney and liver function tests', 'Microbiology and infection screening'],
        conditions: ['Infectious diseases & malaria', 'Anemia & blood disorders', 'Diabetes screening', 'Renal & hepatic function', 'Urinary tract & GI infections'],
        hours: '24/7 for Emergency & Inpatient | Outpatient Walk-in: Mon–Sat, 7:00 AM – 7:00 PM',
        docKeys: ['outpatient', 'radiology']
    },
    radiology: {
        category: 'Diagnostic Services',
        title: 'Radiology and Imaging Services',
        subtitle: 'High-resolution diagnostic imaging including X-ray, Ultrasound, CT, MRI, and ECG.',
        icon: 'scan',
        image: 'images/hero-2.jpg',
        overview: 'Our Radiology Department combines low-dose modern imaging technology with experienced consultant radiologists to provide precise internal views of organs, bones, and soft tissues.',
        offerings: ['X-ray services', 'Ultrasound scans', 'CT scans', 'MRI scans', 'Mammography', 'ECG services (cardiac testing)'],
        conditions: ['Bone fractures & joint injuries', 'Abdominal & obstetric scans', 'Neurological & spine imaging', 'Breast cancer screening', 'Cardiac rhythm assessment'],
        hours: 'X-Ray & CT: 24/7 | MRI, Mammography & Routine Ultrasound: Mon–Sat, 7:30 AM – 6:00 PM',
        docKeys: ['radiology', 'cardiology']
    },
    ecg: { aliasOf: 'radiology', title: 'ECG & Cardiac Testing', subtitle: 'Fast, non-invasive electrocardiograms to evaluate heart rhythm and function.' },
    pharmacy: {
        category: 'Treatment & Support',
        title: 'Pharmacy Services',
        subtitle: 'Genuine, quality-assured medications dispensed with expert clinical counselling.',
        icon: 'pill',
        image: 'images/hero-2.jpg',
        overview: 'Peluma Medical Center Pharmacy is stocked with genuine prescription and over-the-counter medications sourced directly from approved distributors.',
        offerings: ['Prescription medication dispensing', 'Over-the-counter medicines', 'Medication counselling', 'Drug administration guidance', 'Medication management', 'Pharmaceutical supplies'],
        conditions: ['Chronic medication refills', 'Acute infection therapy', 'Pediatric dosing support', 'Post-operative pain management', 'First aid & home care supplies'],
        hours: 'Open 24 Hours / 7 Days a Week',
        docKeys: ['outpatient']
    },
    surgical: {
        category: 'Clinical Services',
        title: 'Surgical Services',
        subtitle: 'Modern operating theatres delivering safe general, orthopedic, and specialized surgery.',
        icon: 'scissors',
        image: 'images/theatre.jpg',
        overview: 'Our state-of-the-art operating theatres follow strict international sterility and patient safety standards.',
        offerings: ['General surgery', 'Minor surgery', 'Major surgery', 'Orthopedic surgery', 'Obstetric and gynecological surgery', 'Preoperative assessment', 'Postoperative monitoring'],
        conditions: ['Appendicitis & hernias', 'Fractures & joint repair', 'Gallbladder & GI surgery', 'Caesarean & gynecological procedures', 'Lumps, cysts & soft tissue repair'],
        hours: 'Emergency Theatres: 24/7 | Elective Surgeries: Mon–Sat, 7:00 AM – 5:00 PM',
        docKeys: ['surgical', 'maternity']
    },
    cardiology: { category: 'Specialized Clinics', title: 'Cardiology Clinic', subtitle: 'Expert heart care, ECG testing, and cardiovascular disease management.', icon: 'heart-pulse', image: 'images/hero-1.jpg', overview: 'Thorough evaluation, non-invasive diagnostics, and long-term treatment plans for heart and vascular conditions.', offerings: ['Cardiology consultations', 'ECG services', 'Hypertension management', 'Heart failure monitoring', 'Preventive cardiac screening'], conditions: ['Hypertension', 'Coronary artery disease', 'Arrhythmias', 'Heart failure'], hours: 'Mon, Wed & Fri: 8:30 AM – 4:00 PM', docKeys: ['cardiology'] },
    dental: { category: 'Specialized Clinics', title: 'Dental Clinic', subtitle: 'Gentle, modern dentistry for healthy teeth, gums, and confident smiles.', icon: 'smile', image: 'images/hero-1.jpg', overview: 'Preventative, restorative, and emergency oral care for adults and children.', offerings: ['Dental consultations', 'Tooth extraction', 'Dental fillings', 'Teeth cleaning and scaling', 'Root canal treatment', 'Dental X-rays'], conditions: ['Toothache & cavities', 'Gum disease', 'Root infections'], hours: 'Mon–Sat: 8:30 AM – 5:00 PM', docKeys: ['dental'] },
    ophthalmology: { category: 'Specialized Clinics', title: 'Eye Clinic (Ophthalmology)', subtitle: 'Comprehensive vision testing, eye disease management, and minor eye procedures.', icon: 'eye', image: 'images/hero-1.jpg', overview: 'Protecting your vision with modern diagnostic instruments.', offerings: ['Comprehensive eye exams', 'Glaucoma & cataract screening', 'Diabetic eye checks', 'Eye infection treatment'], conditions: ['Refractive errors', 'Cataracts', 'Glaucoma', 'Conjunctivitis'], hours: 'Mon, Tue & Thu: 9:00 AM – 4:00 PM', docKeys: ['ophthalmology'] },
    ent: { category: 'Specialized Clinics', title: 'ENT Clinic', subtitle: 'Specialized care for hearing, sinus, throat, and balance conditions.', icon: 'ear', image: 'images/hero-1.jpg', overview: 'Diagnosis and treatment of ear, nose, sinus, and throat conditions.', offerings: ['ENT consultations', 'Ear wax removal', 'Sinus & allergy management', 'Tonsillitis care'], conditions: ['Sinusitis', 'Ear infections', 'Tonsillitis'], hours: 'Tue & Thu: 9:00 AM – 4:00 PM', docKeys: ['outpatient'] },
    orthopedics: { category: 'Specialized Clinics', title: 'Orthopedic Clinic', subtitle: 'Specialized care for bones, joints, spine, and sports injuries.', icon: 'bone', image: 'images/theatre.jpg', overview: 'Restoring strength, alignment, and pain-free movement.', offerings: ['Orthopedic consultations', 'Fracture care & casting', 'Joint & arthritis management', 'Sports injury evaluation'], conditions: ['Fractures', 'Osteoarthritis', 'Ligament tears'], hours: 'Tue–Sat: 8:30 AM – 4:30 PM', docKeys: ['surgical', 'physiotherapy'] },
    dermatology: { category: 'Specialized Clinics', title: 'Dermatology Clinic', subtitle: 'Medical care for skin, hair, and nail conditions across all ages.', icon: 'sparkles', image: 'images/hero-1.jpg', overview: 'Evidence-based care for common and complex skin conditions.', offerings: ['Skin consultations', 'Acne & eczema management', 'Allergy & rash evaluation'], conditions: ['Eczema', 'Acne', 'Psoriasis', 'Fungal infections'], hours: 'Tue–Fri: 10:00 AM – 4:00 PM', docKeys: ['dermatology'] },
    oncology: { category: 'Specialized Clinics', title: 'Oncology & Screening', subtitle: 'Early cancer detection, oncology consultations, and supportive care.', icon: 'ribbon', image: 'images/hero-2.jpg', overview: 'Early screening, accurate staging, and compassionate multidisciplinary support.', offerings: ['Cancer screening & mammography', 'Oncology consultations', 'Palliative care'], conditions: ['Breast, cervical & prostate screening'], hours: 'Wed & Fri: 9:00 AM – 3:30 PM', docKeys: ['outpatient', 'radiology'] },
    neurology: { category: 'Specialized Clinics', title: 'Neurology Clinic', subtitle: 'Evaluation and management of brain, spine, and nervous system disorders.', icon: 'brain', image: 'images/hero-2.jpg', overview: 'Comprehensive care for neurological conditions alongside CT/MRI imaging.', offerings: ['Neurological consultations', 'Migraine management', 'Stroke follow-up'], conditions: ['Migraines', 'Epilepsy', 'Stroke recovery'], hours: 'Mon & Thu: 9:30 AM – 3:30 PM', docKeys: ['outpatient', 'physiotherapy'] },
    urology: { category: 'Specialized Clinics', title: 'Urology Clinic', subtitle: 'Confidential care for urinary tract, kidney, and male reproductive health.', icon: 'shield', image: 'images/hero-1.jpg', overview: 'Discreet diagnostic and treatment services for urinary and renal health.', offerings: ['Urology consultations', 'Prostate screening', 'Kidney stone evaluation'], conditions: ['UTIs', 'Kidney stones', 'Prostate health'], hours: 'Wed & Fri: 9:00 AM – 4:00 PM', docKeys: ['surgical'] },
    psychiatry: { category: 'Specialized Clinics', title: 'Psychiatry & Mental Health', subtitle: 'Confidential, stigma-free mental health care and psychological counselling.', icon: 'heart', image: 'images/hero-1.jpg', overview: 'Supportive therapy and medical management in a safe, confidential setting.', offerings: ['Psychiatric consultations', 'Stress & depression management', 'Counselling & psychotherapy'], conditions: ['Anxiety', 'Depression', 'Insomnia & burnout'], hours: 'Mon–Fri: 9:00 AM – 4:30 PM', docKeys: ['psychiatry'] },
    gastroenterology: { category: 'Specialized Clinics', title: 'Gastroenterology Clinic', subtitle: 'Diagnosis and treatment of digestive system, liver, and abdominal conditions.', icon: 'apple', image: 'images/hero-1.jpg', overview: 'Restoring digestive comfort and liver health.', offerings: ['GI consultations', 'Ulcer & acid reflux management', 'Liver function screening'], conditions: ['Gastritis & ulcers', 'Acid reflux', 'IBS'], hours: 'Tue & Thu: 9:00 AM – 4:00 PM', docKeys: ['outpatient'] },
    physiotherapy: { category: 'Treatment & Support', title: 'Physiotherapy & Rehabilitation', subtitle: 'Restoring mobility, strength, and independence after injury or surgery.', icon: 'activity', image: 'images/hero-1.jpg', overview: 'Personalized exercise and manual therapy plans to accelerate recovery.', offerings: ['Physical rehabilitation', 'Sports injury treatment', 'Post-surgical rehab', 'Back & neck pain management', 'Stroke rehab'], conditions: ['Back pain', 'Sprains', 'Post-fracture stiffness', 'Arthritis'], hours: 'Mon–Sat: 8:00 AM – 5:00 PM', docKeys: ['physiotherapy'] },
    nutrition: { aliasOf: 'preventive', title: 'Nutrition & Dietetics', subtitle: 'Evidence-based dietary counselling for chronic illness, maternity, and wellness.' },
    preventive: { category: 'Additional Services', title: 'Preventive Health Screening', subtitle: 'Proactive check-ups, screenings, and lifestyle counselling.', icon: 'heart-handshake', image: 'images/hero-1.jpg', overview: 'Detect risk factors early with our comprehensive executive and family wellness packages.', offerings: ['General medical check-ups', 'Vaccination & immunization', 'Nutrition counselling', 'Diabetes & hypertension screening'], conditions: ['Executive check-ups', 'Pre-employment medicals'], hours: 'Mon–Sat: 7:30 AM – 5:00 PM', docKeys: ['outpatient', 'cardiology'] },
    ambulance: { aliasOf: 'emergency', title: 'Ambulance Services', subtitle: '24/7 advanced life support ambulances staffed by trained paramedics.' },
    'home-care': { aliasOf: 'outpatient', title: 'Home-Based Care', subtitle: 'Compassionate nursing, wound care, and physiotherapy delivered at your home.' },
    telemedicine: { aliasOf: 'outpatient', title: 'Telemedicine Consultations', subtitle: 'Connect with our doctors securely from home via video or phone.' },
    insurance: { aliasOf: 'outpatient', title: 'Insurance & Claims', subtitle: 'Cashless outpatient and inpatient claims with SHA/NHIF and 20+ insurers.' }
};

function getService(key) {
    const raw = SERVICES_DATA[key];
    if (!raw) return SERVICES_DATA.outpatient;
    if (raw.aliasOf && SERVICES_DATA[raw.aliasOf]) {
        return { ...SERVICES_DATA[raw.aliasOf], title: raw.title, subtitle: raw.subtitle, key };
    }
    return { ...raw, key };
}
