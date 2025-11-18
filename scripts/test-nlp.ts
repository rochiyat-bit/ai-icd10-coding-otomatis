import { processRecord } from '../src/lib/nlp/processor';

async function testNLPEngine() {
  console.log('🧪 Testing NLP Engine\n');

  const sampleNotes = `
Patient presents with high fever (39.5°C), severe headache, and abdominal pain for 5 days.
Physical examination shows rose spots on abdomen. Patient reports recent travel to endemic area.
Blood culture pending. Clinical impression suggests typhoid fever.
Started on IV antibiotics.
`;

  console.log('Sample Clinical Notes:');
  console.log('─'.repeat(60));
  console.log(sampleNotes);
  console.log('─'.repeat(60));

  try {
    console.log('\n⏳ Processing with NLP engine...\n');
    const startTime = Date.now();

    const { results, metadata } = await processRecord(sampleNotes);

    const processingTime = Date.now() - startTime;

    console.log('✅ NLP Analysis Complete!\n');
    console.log(`Processing Time: ${processingTime}ms\n`);

    console.log('ICD-10 Code Suggestions:');
    console.log('═'.repeat(80));

    if (results.length === 0) {
      console.log('No ICD codes found. This might indicate:');
      console.log('1. Database is not seeded with ICD codes');
      console.log('2. No matching codes for the clinical notes');
      console.log('\nPlease run: npm run seed');
    } else {
      results.forEach((result, index) => {
        console.log(`\n${index + 1}. ${result.icdCode} - ${result.description}`);
        console.log(`   Confidence: ${(result.confidence * 100).toFixed(1)}%`);
        console.log(`   Type: ${result.type}`);
        console.log(`   Match Type: ${result.matchType}`);
        console.log(`   Extracted: "${result.extractedText.substring(0, 80)}..."`);
        console.log(`   Reasoning: ${result.reasoning}`);
      });
    }

    console.log('\n' + '═'.repeat(80));
    console.log('\nMetadata:');
    console.log(`- NLP Version: ${metadata.nlpVersion}`);
    console.log(`- Entities Extracted: ${metadata.totalEntitiesExtracted}`);
    console.log(`- Diagnoses Found: ${metadata.extractedDiagnoses}`);
    console.log(`- Symptoms Found: ${metadata.extractedSymptoms}`);
    console.log(`- Chief Complaints: ${metadata.chiefComplaints.length}`);
    console.log(`- Confidence Threshold: ${metadata.confidenceThreshold}`);

    console.log('\n✅ NLP Engine is working correctly!\n');
  } catch (error) {
    console.error('\n❌ NLP Test failed:', error);
    console.log('\nTroubleshooting:');
    console.log('1. Make sure database is initialized: npm run db:init');
    console.log('2. Check that ICD codes are seeded');
    console.log('3. Verify database connection in .env file\n');
    process.exit(1);
  }
}

testNLPEngine();
