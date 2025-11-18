'use strict';
const { v4: uuidv4 } = require('uuid');

module.exports = {
  async up(queryInterface, Sequelize) {
    // Get admin user ID
    const [users] = await queryInterface.sequelize.query(
      `SELECT id FROM users WHERE email = 'admin@hospital.com' LIMIT 1;`
    );

    if (!users || users.length === 0) {
      console.log('Admin user not found. Skipping sample records seeding.');
      return;
    }

    const userId = users[0].id;

    const records = [
      {
        id: uuidv4(),
        patient_name: 'John Doe',
        patient_id: 'P001',
        mrn: 'MRN-2024-001',
        date_of_service: '2024-01-15',
        clinical_notes: `Patient presents with high fever (39.5°C), severe headache, and abdominal pain for 5 days. Physical examination shows rose spots on abdomen and hepatosplenomegaly. Patient reports recent travel to endemic area 2 weeks ago. Blood culture pending. Widal test shows elevated titers. Clinical impression strongly suggests typhoid fever. Started on IV Ceftriaxone 2g daily and supportive care with IV fluids. Patient admitted for observation.`,
        chief_complaint: 'High fever and severe headache for 5 days',
        diagnosis: 'Suspected Typhoid Fever',
        procedures: 'Blood culture, Complete blood count, Widal test, Liver function test',
        additional_notes: 'Patient admitted to isolation ward. Contact tracing initiated for family members.',
        status: 'pending',
        user_id: userId,
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        id: uuidv4(),
        patient_name: 'Jane Smith',
        patient_id: 'P002',
        mrn: 'MRN-2024-002',
        date_of_service: '2024-01-16',
        clinical_notes: `45-year-old female presents with persistent productive cough for 3 weeks, night sweats for 2 months, and significant weight loss (5kg in 2 months). Low-grade fever documented. Chest X-ray shows infiltrates in upper lobes bilaterally with cavitation. Sputum AFB smear positive (3+). HIV screening negative. PPD skin test strongly positive. Diagnosis: Pulmonary Tuberculosis. Patient started on standard DOTS regimen: Rifampicin 450mg, Isoniazid 300mg, Pyrazinamide 1500mg, Ethambutol 800mg daily. Patient counseled on treatment compliance and infection control.`,
        chief_complaint: 'Persistent cough for 3 weeks with night sweats',
        diagnosis: 'Pulmonary Tuberculosis',
        procedures: 'Chest X-ray, Sputum AFB smear x3, HIV screening, PPD skin test, Liver function test',
        additional_notes: 'Contact tracing initiated. Patient enrolled in DOTS program with directly observed therapy. Family screening scheduled.',
        status: 'pending',
        user_id: userId,
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        id: uuidv4(),
        patient_name: 'Ahmad Rahman',
        patient_id: 'P003',
        mrn: 'MRN-2024-003',
        date_of_service: '2024-01-17',
        clinical_notes: `Child, 3 years old, brought by parents with severe watery diarrhea for 24 hours, approximately 15-20 episodes. Associated with vomiting (8 episodes) and signs of severe dehydration. Stool appears like rice water. Patient lives in area with recent cholera outbreak. Physical exam shows sunken eyes, dry mucous membranes, poor skin turgor, weak rapid pulse. Rapid diagnostic test positive for Vibrio cholerae O1. Immediate aggressive rehydration therapy initiated with Ringer's Lactate IV followed by ORS. Patient showing improvement after 6 hours of treatment. Stool culture sent.`,
        chief_complaint: 'Severe watery diarrhea and vomiting for 24 hours',
        diagnosis: 'Cholera',
        procedures: 'Stool examination, Rapid diagnostic test for cholera, Stool culture, Electrolyte panel, IV fluid therapy',
        additional_notes: 'Public health department notified as per protocol. Family educated on hygiene and water safety. Zinc supplementation started.',
        status: 'pending',
        user_id: userId,
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        id: uuidv4(),
        patient_name: 'Maria Garcia',
        patient_id: 'P004',
        mrn: 'MRN-2024-004',
        date_of_service: '2024-01-18',
        clinical_notes: `2-year-old child with acute onset of bloody diarrhea since yesterday, approximately 12 episodes with visible blood and mucus. Severe abdominal cramps and fever (38.8°C). Child appears irritable, dehydrated, and refuses oral intake. Parents report other children in daycare have similar symptoms. Stool examination shows numerous WBCs and RBCs. Stool culture grows Shigella dysenteriae sensitive to ciprofloxacin. Started on IV ciprofloxacin and rehydration therapy. Clinical improvement noted after 24 hours.`,
        chief_complaint: 'Bloody diarrhea with fever since yesterday',
        diagnosis: 'Shigellosis (Bacillary Dysentery)',
        procedures: 'Stool culture and sensitivity, Microscopic stool examination, Complete blood count, Electrolyte panel',
        additional_notes: 'Daycare outbreak investigation initiated by health department. Parents counseled on hand hygiene and proper food handling. Antibiotic compliance emphasized.',
        status: 'pending',
        user_id: userId,
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        id: uuidv4(),
        patient_name: 'Robert Johnson',
        patient_id: 'P005',
        mrn: 'MRN-2024-005',
        date_of_service: '2024-01-19',
        clinical_notes: `Adult patient, 35 years old, presents with acute gastroenteritis following consumption of leftover fried rice at a community event approximately 6 hours ago. Sudden onset of severe nausea, vomiting (6 episodes), and abdominal cramps. No fever or diarrhea. Multiple attendees from the same event affected with similar symptoms. Stool culture eventually grew Staphylococcus aureus with enterotoxin production. Diagnosis: Foodborne staphylococcal intoxication. Supportive treatment provided with IV fluids and antiemetics. Symptoms resolving within 24 hours. Food safety investigation initiated by local health department. Food samples from event collected for testing.`,
        chief_complaint: 'Severe nausea and vomiting 6 hours after eating at community event',
        diagnosis: 'Foodborne bacterial intoxication (Staphylococcal)',
        procedures: 'Stool culture, Blood work, Supportive IV therapy',
        additional_notes: 'Outbreak investigation in progress. Food handler screening planned. Patient fully recovered within 48 hours.',
        status: 'pending',
        user_id: userId,
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        id: uuidv4(),
        patient_name: 'Sarah Williams',
        patient_id: 'P006',
        mrn: 'MRN-2024-006',
        date_of_service: '2024-01-20',
        clinical_notes: `58-year-old female with known Type 2 Diabetes Mellitus for 10 years, presents for routine follow-up. Patient reports polyuria, polydipsia, and fatigue. Blood pressure: 145/92 mmHg. HbA1c: 9.2% (poor control). Fasting blood glucose: 245 mg/dL. BMI: 32 (obese). Fundoscopic examination shows early diabetic retinopathy. Urinalysis shows microalbuminuria. Current medications: Metformin 1000mg twice daily. Treatment plan: Add Glimepiride 2mg daily, intensify lifestyle modifications, refer to ophthalmology and dietitian. Target HbA1c <7%. Follow-up in 3 months.`,
        chief_complaint: 'Routine diabetes follow-up, increased thirst and urination',
        diagnosis: 'Type 2 Diabetes Mellitus with hyperglycemia, uncontrolled. Essential Hypertension. Obesity.',
        procedures: 'HbA1c, Fasting blood glucose, Lipid profile, Urinalysis, Fundoscopy, Blood pressure monitoring',
        additional_notes: 'Patient counseled on diet, exercise, medication compliance. Diabetes education reinforced. Referrals placed.',
        status: 'pending',
        user_id: userId,
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        id: uuidv4(),
        patient_name: 'Michael Chen',
        patient_id: 'P007',
        mrn: 'MRN-2024-007',
        date_of_service: '2024-01-21',
        clinical_notes: `65-year-old male brought to emergency with acute onset of left-sided weakness and slurred speech starting 2 hours ago. Wife reports sudden confusion and facial droop. No history of trauma. Known risk factors: Hypertension (15 years), atrial fibrillation (not on anticoagulation), smoking 30 pack-years. Vital signs: BP 180/105, irregular pulse. NIH Stroke Scale: 12. CT scan brain shows no hemorrhage. MRI shows acute infarction in right middle cerebral artery territory. Diagnosis: Acute ischemic stroke (CVA). Thrombolytic therapy administered within therapeutic window. Admitted to stroke unit for monitoring and rehabilitation.`,
        chief_complaint: 'Sudden left-sided weakness and speech difficulty',
        diagnosis: 'Acute cerebral infarction (Ischemic stroke). Atrial fibrillation. Essential hypertension.',
        procedures: 'CT scan brain non-contrast, MRI brain with diffusion, ECG, Cardiac monitoring, Thrombolytic therapy (rtPA)',
        additional_notes: 'Stroke protocol activated. Anticoagulation initiated. Physical therapy and speech therapy consultations placed. Patient stable, showing improvement.',
        status: 'pending',
        user_id: userId,
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        id: uuidv4(),
        patient_name: 'Lisa Anderson',
        patient_id: 'P008',
        mrn: 'MRN-2024-008',
        date_of_service: '2024-01-22',
        clinical_notes: `42-year-old female presents with productive cough for 5 days, yellow-green sputum, fever (38.5°C), and dyspnea. Denies chest pain. On examination: respiratory rate 24/min, decreased breath sounds and crackles in right lower lobe. Chest X-ray shows right lower lobe consolidation consistent with pneumonia. SpO2: 93% on room air. WBC: 15,000 with neutrophilia. Diagnosis: Community-acquired pneumonia. Started on IV Ceftriaxone 1g every 12 hours and Azithromycin 500mg daily. Supportive care with oxygen supplementation and bronchodilators. Patient admitted for 48-hour observation.`,
        chief_complaint: 'Productive cough with fever for 5 days',
        diagnosis: 'Community-acquired pneumonia, right lower lobe',
        procedures: 'Chest X-ray PA and lateral, Complete blood count, Blood culture, Sputum culture, Pulse oximetry',
        additional_notes: 'Patient responding well to antibiotics. Afebrile after 36 hours. Discharged on oral antibiotics to complete 7-day course.',
        status: 'pending',
        user_id: userId,
        created_at: new Date(),
        updated_at: new Date(),
      },
    ];

    await queryInterface.bulkInsert('medical_records', records, {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('medical_records', null, {});
  },
};
