/** Quick manual check of the global search. Run with: npm run search-check */
import { search } from '../src/services/searchService'

for (const query of ['biology', 'force', 'light', 'sorting', 'ncert', 'angles']) {
  console.log(`\n"${query}"`)
  const results = search(query, 5)
  if (!results.length) console.log('   (no results)')
  for (const result of results) {
    console.log(`   [${result.kind}] ${result.title}  —  ${result.path}`)
  }
}
