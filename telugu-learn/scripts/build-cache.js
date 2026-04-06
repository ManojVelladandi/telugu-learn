#!/usr/bin/env node
/**
 * TeluguLearn — Build Cache Script
 * Prepares curriculum data and sample exercises for offline use.
 * Run: npm run build
 */
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, '..');

async function buildCache() {
  console.log('🏗  Building TeluguLearn offline cache...');

  // Copy curriculum map to public for SW access
  const currMap = path.join(ROOT, 'src/curriculum/curriculum-map.json');
  const pubDir = path.join(ROOT, 'public');
  await fs.mkdir(path.join(pubDir, 'curriculum'), { recursive: true });
  await fs.copyFile(currMap, path.join(pubDir, 'curriculum', 'curriculum-map.json'));
  console.log('✓ Curriculum map → public/curriculum/');

  // Generate sample exercises JSON for offline use
  const sampleExercises = {
    generated: new Date().toISOString(),
    exercises: {
      Mathematics: {
        CLASS_6: [ { type:'mcq', q_te:'5/6 + 1/3 = ?', q_en:'Add: 5/6 + 1/3', options:['7/6','1','7/9','6/9'], answer:'A', explanation:'LCM=6. (5+2)/6=7/6', difficulty:'easy' } ],
        CLASS_9: [ { type:'mcq', q_te:'x² - 5x + 6 = 0 లో x విలువలు ఏవి?', q_en:'Solve x² - 5x + 6 = 0', options:['x=2,3','x=1,6','x=2,4','x=-2,-3'], answer:'A', explanation:'(x-2)(x-3)=0 so x=2 or x=3', difficulty:'medium' } ],
        CLASS_10: [ { type:'mcq', q_te:'sin²θ + cos²θ = ?', q_en:'What is sin²θ + cos²θ?', options:['0','1','2','sin2θ'], answer:'B', explanation:'Fundamental Pythagorean identity: sin²θ + cos²θ = 1', difficulty:'easy' } ]
      },
      Science: {
        CLASS_9: [ { type:'mcq', q_te:'న్యూటన్ మొదటి గతి నియమం గురించి సరైన వాక్యం ఏది?', q_en:"Which is correct about Newton's First Law?", options:['Force = mass × acceleration','Objects at rest stay at rest unless force applied','Action-reaction forces','Momentum is conserved'], answer:'B', explanation:"Newton's 1st Law (Inertia): an object remains at rest or in uniform motion unless acted on by a net force.", difficulty:'medium' } ]
      },
      Telugu: {
        CLASS_7: [ { type:'open', q_te:'"ఆకాశం" పదానికి సమానార్థ పదాలు రాయండి.', q_en:'Write synonyms for "Aakasam" (sky) in Telugu', answer:'గగనం (gaganam), నభం (nabham), అంతరిక్షం (antarikshm)', explanation:'Telugu has rich synonyms from Sanskrit roots', difficulty:'easy' } ]
      }
    }
  };

  await fs.mkdir(path.join(pubDir, 'data'), { recursive: true });
  await fs.writeFile(path.join(pubDir, 'data', 'sample-exercises.json'), JSON.stringify(sampleExercises, null, 2));
  console.log('✓ Sample exercises → public/data/');

  // Create icons directory placeholder
  await fs.mkdir(path.join(pubDir, 'icons'), { recursive: true });
  console.log('✓ Icons directory ready (add PNG icons before deploy)');

  console.log('\n✅ Build complete! Run: npm run dev');
}

buildCache().catch(err => { console.error(err); process.exit(1); });
