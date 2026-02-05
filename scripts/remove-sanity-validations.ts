import fs from 'fs';
import path from 'path';

const schemasDir = path.join(process.cwd(), 'sanity', 'schemas');

// Get all .ts files in schemas directory
const files = fs.readdirSync(schemasDir).filter(file => file.endsWith('.ts'));

let totalChanges = 0;

files.forEach(file => {
  const filePath = path.join(schemasDir, file);
  let content = fs.readFileSync(filePath, 'utf-8');
  
  // Count how many validations we'll remove
  const beforeCount = (content.match(/validation:\s*\(Rule\)\s*=>\s*Rule\.required\(\)/g) || []).length;
  
  // Remove standalone .required() validations
  content = content.replace(
    /validation:\s*\(Rule\)\s*=>\s*Rule\.required\(\),?\s*\n/g,
    ''
  );
  
  // Remove .required() from chains like Rule.required().max(160)
  // Keep the rest of the chain
  content = content.replace(
    /validation:\s*\(Rule\)\s*=>\s*Rule\.required\(\)\./g,
    'validation: (Rule) => Rule.'
  );
  
  // Remove .required() from chains like Rule.required().min(1).max(8)
  content = content.replace(
    /Rule\.required\(\)\./g,
    'Rule.'
  );
  
  const afterCount = (content.match(/validation:\s*\(Rule\)\s*=>\s*Rule\.required\(\)/g) || []).length;
  const removed = beforeCount - afterCount;
  
  if (removed > 0) {
    fs.writeFileSync(filePath, content, 'utf-8');
    console.log(`✅ ${file}: Removed ${removed} required validations`);
    totalChanges += removed;
  }
});

console.log(`\n🎉 Total: Removed ${totalChanges} required validations from ${files.length} schema files`);
